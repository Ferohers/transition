//! Parse complete exports before touching the active session. Never echo input.
use super::normalize_domain;
use serde_json::{Value, json};
use std::collections::HashSet;

const INVALID: &str = "Invalid or unsupported cookie. Check the export and remove expired or partitioned entries. Nothing was imported.";
type Batch = (Vec<Value>, Vec<Value>);

fn cookie(obj: &Value, fallback: Option<&str>) -> Result<Value, String> {
    let name = obj["name"].as_str().ok_or(INVALID)?;
    let value = obj["value"].as_str().ok_or(INVALID)?;
    if name.is_empty()
        || name
            .bytes()
            .any(|b| !b.is_ascii_graphic() || b"()<>@,;:\\\"/[]?={}".contains(&b))
        || value.chars().any(|c| c.is_control() || c == ';')
        || name.len() + value.len() > 4096
        || !obj["partitionKey"].is_null()
        || obj["partitioned"] == true
        || !obj["firstPartyDomain"].as_str().unwrap_or("").is_empty()
    {
        return Err(INVALID.into());
    }
    let raw = match obj.get("domain") {
        Some(d) => d.as_str().ok_or(INVALID)?,
        None => fallback.ok_or(INVALID)?,
    };
    let bare = raw.strip_prefix('.').unwrap_or(raw).to_ascii_lowercase();
    if bare.len() > 253
        || !bare.contains('.')
        || bare.split('.').any(|l| {
            l.is_empty()
                || l.len() > 63
                || l.starts_with('-')
                || l.ends_with('-')
                || !l.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
        })
        || crate::routes_browser::is_forbidden_browser_host(&format!("https://{bare}"))
    {
        return Err(INVALID.into());
    }
    let flag = |key: &str, default: bool| match obj.get(key) {
        Some(v) => v.as_bool().ok_or(INVALID),
        None => Ok(default),
    };
    let host_prefix = name.starts_with("__Host-");
    let host_only = flag("hostOnly", !raw.starts_with('.'))? || host_prefix;
    let domain = if host_only { bare } else { format!(".{bare}") };
    let path = match obj.get("path") {
        Some(v) => v.as_str().ok_or(INVALID)?,
        None => "/",
    };
    if !path.starts_with('/') || path.chars().any(char::is_control) {
        return Err(INVALID.into());
    }
    let path = if host_prefix { "/" } else { path };
    let expires = match obj.get("expires").or_else(|| obj.get("expirationDate")) {
        None | Some(Value::Null) => -1.,
        Some(v) => v.as_f64().ok_or(INVALID)?,
    };
    if expires != -1.
        && (expires <= md_core::time::now_ms() as f64 / 1000. || expires > 253402300799.)
    {
        return Err(INVALID.into());
    }
    let secure = flag("secure", true)? || host_prefix || name.starts_with("__Secure-");
    let same = match obj["sameSite"]
        .as_str()
        .unwrap_or("")
        .to_ascii_lowercase()
        .as_str()
    {
        "strict" => "Strict",
        "none" | "no_restriction" if secure => "None",
        "" | "lax" | "unspecified" | "none" | "no_restriction" => "Lax",
        _ => return Err(INVALID.into()),
    };
    Ok(
        json!({"name":name,"value":value,"domain":domain,"path":path,"expires":expires,
        "size":name.len()+value.len(),"httpOnly":flag("httpOnly",false)?,"secure":secure,"session":expires<0.,"sameSite":same}),
    )
}

fn valid_origin(o: &Value) -> bool {
    let Some(raw) = o["origin"].as_str() else {
        return false;
    };
    let Ok(url) = url::Url::parse(raw) else {
        return false;
    };
    matches!(url.scheme(), "http" | "https")
        && url.origin().ascii_serialization() == raw
        && !crate::routes_browser::is_forbidden_browser_host(raw)
        && o.as_object().is_some_and(|map| {
            map.keys()
                .all(|k| matches!(k.as_str(), "origin" | "localStorage" | "sessionStorage"))
        })
        && ["localStorage", "sessionStorage"].iter().all(|k| {
            o.get(k).is_none_or(|v| {
                v.as_array().is_some_and(|a| {
                    a.iter()
                        .all(|x| x["name"].is_string() && x["value"].is_string())
                })
            })
        })
}

fn key(c: &Value) -> (&str, &str, &str) {
    (
        c["name"].as_str().unwrap_or_default(),
        c["domain"].as_str().unwrap_or_default(),
        c["path"].as_str().unwrap_or("/"),
    )
}

pub(super) fn parse_cookie_import(raw: &str, default: Option<&str>) -> Result<Batch, String> {
    if raw.len() > 2 * 1024 * 1024 {
        return Err("Cookie export exceeds 2 MB.".into());
    }
    let raw = raw.trim();
    let fallback = default.and_then(normalize_domain);
    let (items, origins) = if raw.starts_with(['[', '{']) {
        let mut doc: Value =
            serde_json::from_str(raw).map_err(|_| "Invalid JSON. Nothing was imported.")?;
        if doc.is_array() {
            (doc, json!([]))
        } else {
            let obj = doc.as_object_mut().ok_or(INVALID)?;
            (
                obj.remove("cookies").unwrap_or(json!([])),
                obj.remove("origins").unwrap_or(json!([])),
            )
        }
    } else {
        let domain = fallback
            .as_deref()
            .ok_or("Enter the exact target host for a Cookie header.")?;
        let header = raw
            .strip_prefix("Cookie:")
            .or_else(|| raw.strip_prefix("cookie:"))
            .unwrap_or(raw);
        let mut items = Vec::new();
        for pair in header.trim_end_matches(';').split(';') {
            let (name, value) = pair.trim().split_once('=').ok_or(INVALID)?;
            items.push(json!({"name":name,"value":value,"domain":domain,"hostOnly":true,"secure":true,"httpOnly":true}));
        }
        (Value::Array(items), json!([]))
    };
    let cookies = items
        .as_array()
        .ok_or(INVALID)?
        .iter()
        .map(|v| cookie(v, fallback.as_deref()))
        .collect::<Result<Vec<_>, _>>()?;
    let origins = origins.as_array().ok_or(INVALID)?;
    let mut seen = HashSet::new();
    let mut sites = HashSet::new();
    if cookies.is_empty() && origins.is_empty()
        || cookies.iter().any(|c| !seen.insert(key(c)))
        || origins
            .iter()
            .any(|o| !valid_origin(o) || !sites.insert(o["origin"].as_str()))
    {
        return Err(INVALID.into());
    }
    Ok((cookies, origins.clone()))
}

pub(crate) fn merge(doc: &mut Value, batch: Batch) -> Result<(usize, usize), String> {
    let (cookies, origins) = batch;
    let counts = (cookies.len(), origins.len());
    let old = doc["cookies"].as_array_mut().ok_or(INVALID)?;
    let keys: HashSet<_> = cookies.iter().map(key).collect();
    old.retain(|c| !keys.contains(&key(c)));
    old.extend(cookies);
    let prior = doc["origins"].as_array_mut().ok_or(INVALID)?;
    prior.retain(|o| !origins.iter().any(|site| site["origin"] == o["origin"]));
    prior.extend(origins);
    Ok(counts)
}
