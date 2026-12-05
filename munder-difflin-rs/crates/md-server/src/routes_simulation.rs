//! Process simulation requests posted by agents and serve validated office kits.
use crate::state::AppState;
use anyhow::{Context, Result, ensure};
use axum::{
    Json, Router,
    extract::{Path, State},
    http::{StatusCode, header},
    response::{IntoResponse, Response},
    routing::{get, post},
};
use md_core::repo_fs::{is_safe_id, open_nofollow_read, safe_resolve};
use serde::{Deserialize, Serialize, de::DeserializeOwned};
use serde_json::{Value, json};
use sha2::{Digest, Sha256};
use std::{
    collections::{BTreeMap, BTreeSet},
    fs,
    io::Read,
    path::{Path as FsPath, PathBuf},
    time::Duration,
};

const REQUEST_LIMIT: u64 = 32 * 1024;
const HTML_LIMIT: u64 = 512 * 1024;
const KIT_LIMIT: u64 = 32 * 1024 * 1024;
const PNG_LIMIT: u64 = 8 * 1024 * 1024;
const JSON_LIMIT: u64 = 1024 * 1024;
const MAX_FILES: usize = 120;

#[derive(Debug, Clone, Copy, PartialEq, Deserialize, Serialize)]
#[serde(rename_all = "lowercase")]
enum Kind {
    Code,
    Office,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Request {
    kind: Kind,
    agent: String,
    words: Option<String>,
    folder: Option<String>,
    name: Option<String>,
    request_id: Option<String>,
}

#[derive(Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct Pending {
    id: String,
    kind: Kind,
    agent: String,
    words: String,
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct Receipt {
    id: String,
    agent: Option<String>,
    ok: bool,
    subject: String,
    message: String,
    theme_id: Option<String>,
    request_id: Option<String>,
}

fn decode<T: DeserializeOwned>(path: &FsPath, limit: u64) -> Result<T> {
    Ok(serde_json::from_slice(&read(path, limit)?)?)
}

fn read(path: &FsPath, limit: u64) -> Result<Vec<u8>> {
    let mut bytes = Vec::new();
    open_nofollow_read(path)
        .map_err(anyhow::Error::msg)?
        .take(limit + 1)
        .read_to_end(&mut bytes)?;
    ensure!(
        bytes.len() as u64 <= limit,
        "{} exceeds its size limit.",
        path.file_name().unwrap_or_default().to_string_lossy()
    );
    Ok(bytes)
}

fn write_json(path: &FsPath, value: &impl Serialize) -> Result<()> {
    write_file(path, &serde_json::to_vec_pretty(value)?)
}

fn write_file(path: &FsPath, bytes: &[u8]) -> Result<()> {
    let parent = path.parent().context("Missing simulation destination.")?;
    let stage = crate::routes_backup::ScratchDir::new(parent, "simulation-file")?;
    let staged = stage.0.join("content");
    fs::write(&staged, bytes)?;
    fs::rename(staged, path)?;
    Ok(())
}

fn requests(home: &FsPath) -> PathBuf {
    home.join("hive/simulation-requests")
}

fn pending_from(state: &AppState) -> Option<Pending> {
    let home = state.harness_home()?;
    decode(&requests(&home).join(".workbench.json"), REQUEST_LIMIT).ok()
}

async fn pending(State(state): State<AppState>) -> Json<Option<Pending>> {
    Json(pending_from(&state))
}

async fn acknowledge(State(state): State<AppState>, Path(id): Path<String>) -> Json<Value> {
    let result = state.harness_home().is_some_and(|home| {
        let _hive = state.hive.lock();
        let location = requests(&home).join(".workbench.json");
        decode::<Pending>(&location, REQUEST_LIMIT).is_ok_and(|item| item.id == id)
            && fs::remove_file(location).is_ok()
    });
    Json(json!({"ok":result}))
}

fn request_identity(path: &FsPath, content: &[u8]) -> String {
    let mut digest = Sha256::new();
    digest.update(path.as_os_str().as_encoded_bytes());
    digest.update([0]);
    digest.update(content);
    format!("{:x}", digest.finalize())[..32].to_string()
}

fn valid_agent(home: &FsPath, id: &str) -> bool {
    let agents = home.join("hive/agents");
    is_safe_id(id) && safe_resolve(&agents.to_string_lossy(), id).is_some_and(|dir| dir.is_dir())
}

fn submitted_folder(home: &FsPath, agent: &str, raw: &str) -> Result<PathBuf> {
    let root = home.join("hive/agents").join(agent).join("simulations");
    ensure!(
        fs::symlink_metadata(&root).is_ok_and(|m| m.is_dir()),
        "The agent simulations directory is missing or linked."
    );
    let relative = FsPath::new(raw)
        .strip_prefix(&root)
        .context("Submit a folder inside your agent's simulations directory.")?;
    ensure!(
        !relative.as_os_str().is_empty(),
        "Submit an individual simulation folder."
    );
    safe_resolve(&root.to_string_lossy(), &relative.to_string_lossy())
        .filter(|path| path.is_dir())
        .context("The simulation folder does not exist or contains a linked path.")
}

fn patch_open_request(state: &AppState, path: &FsPath, id: &str, req: &Request) -> Result<String> {
    let words = req.words.as_deref().unwrap_or("").trim();
    ensure!(
        !words.is_empty() && words.chars().count() <= 4000,
        "Provide a simulation description of up to 4,000 characters."
    );
    let item = Pending {
        id: id.into(),
        kind: req.kind,
        agent: req.agent.clone(),
        words: words.into(),
    };
    let location = path.join(".workbench.json");
    {
        let _hive = state.hive.lock();
        if location.exists() {
            let current: Pending = decode(&location, REQUEST_LIMIT)?;
            ensure!(
                current.id == id,
                "A simulation is already waiting in the workbench. Submit a finished folder instead."
            );
        } else {
            write_json(&location, &item)?;
        }
    }
    state.emit("simulation:pending", json!(item));
    match req.kind {
        Kind::Code => Ok("The description is ready in the Theme workbench. The person can review it and press Send to start the code theme.".into()),
        Kind::Office => Ok(format!(
            "The workbench is waiting for the office kit. Build it with simulation-builder/BUILD.md and ART.md, then submit its finished folder with kind office and requestId {id}. Keep the simulation in your own simulations directory. The brief is:\n{words}"
        )),
    }
}

fn base_name(name: &str) -> bool {
    !name.is_empty()
        && !name.starts_with('.')
        && name
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_' | b'.'))
}

fn picture_path(file: &str) -> bool {
    file.ends_with(".png") && file.split('/').count() <= 5 && file.split('/').all(base_name)
}

fn office_directory(folder: &FsPath, prefix: &FsPath) -> bool {
    prefix.components().count() <= 4
        && fs::symlink_metadata(folder).is_ok_and(|metadata| metadata.is_dir())
}

fn clean_picture(bytes: &[u8]) -> Result<(Vec<u8>, u64)> {
    ensure!(
        bytes.len() >= 33
            && &bytes[..8] == b"\x89PNG\r\n\x1a\n"
            && &bytes[8..16] == b"\x00\x00\x00\x0dIHDR",
        "An art file is not a PNG."
    );
    let width = u32::from_be_bytes(bytes[16..20].try_into()?);
    let height = u32::from_be_bytes(bytes[20..24].try_into()?);
    ensure!(
        (1..=2048).contains(&width) && (1..=2048).contains(&height),
        "PNG dimensions must be between 1 and 2,048 pixels per side."
    );
    let mut decoder = png::Decoder::new(std::io::Cursor::new(bytes));
    decoder.set_transformations(png::Transformations::normalize_to_color8());
    let mut reader = decoder.read_info()?;
    ensure!(
        reader.info().animation_control.is_none(),
        "Use a still PNG for each sprite sheet."
    );
    let size = reader
        .output_buffer_size()
        .context("Invalid PNG image size.")?;
    let mut decoded = vec![0; size];
    let output = reader.next_frame(&mut decoded)?;
    reader.finish()?;

    let count = u64::from(width) * u64::from(height);
    let mut rgba = Vec::with_capacity(count as usize * 4);
    for pixel in decoded[..output.buffer_size()].chunks_exact(output.color_type.samples()) {
        let [mut r, mut g, mut b, a] = match pixel {
            [gray] => [*gray, *gray, *gray, 255],
            [gray, alpha] => [*gray, *gray, *gray, *alpha],
            [r, g, b] => [*r, *g, *b, 255],
            [r, g, b, alpha] => [*r, *g, *b, *alpha],
            _ => anyhow::bail!("Invalid PNG pixel layout."),
        };
        if a == 0 {
            [r, g, b] = [0, 0, 0];
        }
        rgba.extend([r, g, b, a]);
    }
    let mut clean = Vec::new();
    let mut encoder = png::Encoder::new(&mut clean, width, height);
    encoder.set_color(png::ColorType::Rgba);
    {
        let mut writer = encoder.write_header()?;
        writer.write_image_data(&rgba)?;
        writer.finish()?;
    }
    ensure!(
        clean.len() as u64 <= PNG_LIMIT,
        "The cleaned art file exceeds eight MB."
    );
    Ok((clean, count))
}

fn office_files(folder: &FsPath) -> Result<BTreeMap<String, Vec<u8>>> {
    let mut files = BTreeMap::new();
    let mut bytes = 0;
    let mut installed_bytes = 0;
    let mut pixels = 0;
    let mut entries = 0;
    let mut queue = vec![(PathBuf::new(), folder.to_path_buf())];
    while let Some((prefix, dir)) = queue.pop() {
        for entry in fs::read_dir(dir)? {
            let entry = entry?;
            entries += 1;
            ensure!(
                entries <= MAX_FILES * 2,
                "The office kit contains too many files or folders."
            );
            let path = entry.file_name();
            let name = path
                .to_str()
                .filter(|n| base_name(n))
                .context("An office-kit file has an invalid name.")?;
            let metadata = entry.file_type()?;
            let key = prefix.join(name);
            if metadata.is_dir() && office_directory(&entry.path(), &key) {
                queue.push((key, entry.path()));
                continue;
            }
            ensure!(
                metadata.is_file(),
                "Office kits cannot contain links, special files or unexpected directories."
            );
            ensure!(
                files.len() < MAX_FILES,
                "An office kit may contain at most 120 files."
            );
            let image = picture_path(&key.to_string_lossy());
            let note = ["LICENSE", "README", "CREDITS", "ATTRIBUTION"]
                .iter()
                .any(|prefix| name.starts_with(prefix))
                && (name.ends_with(".md") || name.ends_with(".txt"));
            ensure!(
                image
                    || (prefix.as_os_str().is_empty()
                        && (matches!(name, "manifest.json" | "map.json" | "lines.json") || note)),
                "Unexpected office-kit file: {}",
                key.display()
            );
            let mut content = read(&entry.path(), if image { PNG_LIMIT } else { JSON_LIMIT })?;
            bytes += content.len() as u64;
            if image {
                let (clean, count) = clean_picture(&content)
                    .with_context(|| format!("Invalid picture {}", key.display()))?;
                content = clean;
                pixels += count;
            }
            installed_bytes += content.len() as u64;
            ensure!(
                bytes <= KIT_LIMIT && installed_bytes <= KIT_LIMIT && pixels <= 6_000_000,
                "Office-kit art exceeds the total size or pixel limit."
            );
            files.insert(key.to_string_lossy().into_owned(), content);
        }
    }
    Ok(files)
}

fn must_picture<'a>(
    files: &BTreeMap<String, Vec<u8>>,
    referenced: &mut BTreeSet<&'a str>,
    reference: &'a Value,
) -> Result<()> {
    let name = reference
        .as_str()
        .context("An office-kit picture is unnamed.")?;
    ensure!(
        picture_path(name) && files.contains_key(name),
        "Missing office-kit picture {name}."
    );
    referenced.insert(name);
    Ok(())
}

fn validate_office(files: &BTreeMap<String, Vec<u8>>) -> Result<Value> {
    let manifest: Value = serde_json::from_slice(
        files
            .get("manifest.json")
            .context("Missing manifest.json.")?,
    )?;
    let map: Value = serde_json::from_slice(files.get("map.json").context("Missing map.json.")?)?;
    ensure!(
        manifest["format"] == 2 && manifest["base"] == "own",
        "Use an office-kit manifest with format 2 and base own."
    );
    let scene = &manifest["scene"];
    let cell = scene["cell"]
        .as_u64()
        .filter(|n| matches!(n, 16 | 32))
        .context("Choose 16 or 32 pixels per cell.")?;
    let width = scene["width"]
        .as_u64()
        .filter(|n| (1..=2048 / cell).contains(n))
        .context("Invalid office width.")?;
    let height = scene["height"]
        .as_u64()
        .filter(|n| (1..=1536 / cell).contains(n))
        .context("Invalid office height.")?;
    let cells = (width * height) as usize;
    let layers = map["layers"]
        .as_array()
        .filter(|l| (1..=8).contains(&l.len()))
        .context("The office map needs one to eight tile layers.")?;
    let doors = map["doors"]
        .as_array()
        .filter(|l| (1..=16).contains(&l.len()))
        .context("The office map needs one to sixteen doors.")?;
    let walk = map["walk"]
        .as_array()
        .filter(|w| w.len() == cells && w.iter().all(|i| i == 0 || i == 1))
        .context("The walk grid must match the office dimensions.")?;
    let tiles = manifest["tiles"]
        .as_array()
        .filter(|l| (1..=8).contains(&l.len()))
        .context("The office needs one to eight tile sheets.")?;
    let seats = manifest["seats"]
        .as_array()
        .filter(|l| (1..=64).contains(&l.len()))
        .context("The office needs one to sixty-four seats.")?;
    let mut tile_count = 0;
    let mut referenced = BTreeSet::new();
    for tile in tiles {
        must_picture(files, &mut referenced, &tile["file"])?;
        ensure!(
            tile["cell"].as_u64() == Some(cell),
            "The tile sheet uses a different cell size."
        );
        let fname = tile["file"].as_str().context("Tile sheet missing filename.")?;
        let image = files.get(fname).context("Missing tile sheet image.")?;
        let iw = u32::from_be_bytes(image[16..20].try_into()?) as u64;
        let ih = u32::from_be_bytes(image[20..24].try_into()?) as u64;
        ensure!(
            iw.is_multiple_of(cell) && ih.is_multiple_of(cell),
            "Tile sheets must contain whole cells."
        );
        tile_count += iw / cell * (ih / cell);
    }
    for layer in layers {
        ensure!(
            layer["name"].is_string()
                && layer["data"].as_array().is_some_and(|d| d.len() == cells
                    && d.iter()
                        .all(|i| i.as_u64().is_some_and(|t| t <= tile_count))),
            "A tile layer does not match the scene or refers to a missing tile."
        );
    }
    let mut destinations = Vec::new();
    for spot in doors.iter().chain(seats) {
        let x = spot["x"]
            .as_u64()
            .filter(|x| *x < width)
            .context("A door or seat is outside the map.")?;
        let y = spot["y"]
            .as_u64()
            .filter(|y| *y < height)
            .context("A door or seat is outside the map.")?;
        let index = (y * width + x) as usize;
        ensure!(walk[index] == 1, "A door or seat is on a blocked cell.");
        destinations.push(index);
    }
    let mut visited = vec![false; cells];
    let mut todo = vec![destinations[0]];
    while let Some(index) = todo.pop() {
        if visited[index] || walk[index] != 1 {
            continue;
        }
        visited[index] = true;
        let row = width as usize;
        if index % row != 0 {
            todo.push(index - 1);
        }
        if index % row != row - 1 {
            todo.push(index + 1);
        }
        if index >= row {
            todo.push(index - row);
        }
        if index + row < cells {
            todo.push(index + row);
        }
    }
    ensure!(
        destinations.iter().all(|index| visited[*index]),
        "A door or seat cannot be reached from the entrance."
    );
    ensure!(
        seats.iter().all(|seat| seat["name"].is_string()),
        "Every seat needs a name."
    );
    if !manifest["cast"].is_null() {
        let cast = &manifest["cast"];
        must_picture(files, &mut referenced, &cast["sheet"])?;
        let names = cast["characters"]
            .as_array()
            .filter(|list| {
                (1..=64).contains(&list.len())
                    && list.iter().all(|character| character["name"].is_string())
            })
            .context("The cast needs one to sixty-four named characters.")?;
        ensure!(
            ["frameWidth", "frameHeight"]
                .iter()
                .all(|key| matches!(cast[key].as_u64(), Some(16 | 24 | 32 | 48)))
                && cast["frames"]
                    .as_u64()
                    .is_some_and(|n| (1..=8).contains(&n)),
            "The cast sheet needs valid frame dimensions and one to eight frames."
        );
        for character in names {
            for path in ["avatar", "headshot"] {
                if !character[path].is_null() {
                    must_picture(files, &mut referenced, &character[path])?;
                }
            }
        }
        if !manifest["orchestrator"].is_null() {
            ensure!(
                manifest["orchestrator"]["character"]
                    .as_u64()
                    .is_some_and(|n| n < names.len() as u64)
                    && manifest["orchestrator"]["seat"]
                        .as_u64()
                        .is_some_and(|n| n < seats.len() as u64),
                "The orchestrator needs a valid character and seat."
            );
        }
    }
    if !manifest["cover"].is_null() {
        must_picture(files, &mut referenced, &manifest["cover"])?;
    }
    if let Some(props) = manifest["props"].as_array() {
        ensure!(props.len() <= 160, "There are too many props.");
        for prop in props {
            must_picture(files, &mut referenced, &prop["file"])?;
        }
    }
    ensure!(
        files
            .keys()
            .filter(|name| name.ends_with(".png"))
            .all(|name| referenced.contains(name.as_str())),
        "Include only pictures referenced by the office manifest."
    );
    if let Some(lines) = files.get("lines.json") {
        let lines: Value = serde_json::from_slice(lines)?;
        ensure!(lines.is_object(), "lines.json must be a JSON object.");
    }
    Ok(manifest)
}

fn import_office(
    state: &AppState,
    id: &str,
    label: &str,
    req: &Request,
    folder: &FsPath,
) -> Result<String> {
    let key = format!("custom:own:{id}");
    let root = state.data_dir.join("office-themes");
    let target = root.join(id);
    if target.join("theme.json").is_file() {
        return Ok(key);
    }
    let mut files = office_files(folder)?;
    let mut manifest = validate_office(&files)?;
    manifest["id"] = json!(id);
    manifest["label"] = json!(label);
    let cover = manifest["cover"]
        .as_str()
        .map(|file| office_asset(id, file));
    files.insert(
        "manifest.json".into(),
        serde_json::to_vec_pretty(&manifest)?,
    );
    fs::create_dir_all(&root)?;
    let stage = crate::routes_backup::ScratchDir::new(&root, "simulation-office")?;
    let kit = stage.0.join("kit");
    fs::create_dir(&kit)?;
    for (path, bytes) in files {
        let target = kit.join(path);
        fs::create_dir_all(target.parent().context("Missing kit directory")?)?;
        fs::write(target, bytes)?;
    }
    write_json(
        &kit.join("theme.json"),
        &json!({
            "id":key, "base":"own", "label":label, "cover":cover,
            "agent":req.agent, "requestId":req.request_id
        }),
    )?;
    fs::rename(kit, target)?;
    Ok(key)
}

fn import_code(state: &AppState, id: &str, label: &str, folder: &FsPath) -> Result<String> {
    let root = state.data_dir.join("code-themes");
    let key = format!("code:{id}");
    if root.join(format!("{id}.json")).is_file() {
        return Ok(key);
    }
    let meta: Value = decode(&folder.join("theme.json"), REQUEST_LIMIT)?;
    ensure!(meta["kind"] == "code", "theme.json must say kind code.");
    let html = String::from_utf8(read(&folder.join("index.html"), HTML_LIMIT)?)?;
    let lower = html.to_ascii_lowercase();
    ensure!(
        lower.contains("<html") && !lower.contains("<script") && !lower.contains("<canvas"),
        "Submit a self-contained HTML and CSS theme. The preview runs without JavaScript."
    );
    write_file(&root.join(format!("{id}.html")), html.as_bytes())?;
    write_json(
        &root.join(format!("{id}.json")),
        &json!({"id":id,"name":label}),
    )?;
    Ok(key)
}

fn handle(
    state: &AppState,
    home: &FsPath,
    directory: &FsPath,
    id: &str,
    req: &Request,
) -> Result<(String, Option<String>)> {
    ensure!(
        valid_agent(home, &req.agent),
        "The requesting agent is missing or invalid."
    );
    let Some(folder) = &req.folder else {
        return Ok((patch_open_request(state, directory, id, req)?, None));
    };
    let label = req.name.as_deref().unwrap_or("").trim();
    ensure!(
        (1..=40).contains(&label.chars().count()) && !label.chars().any(char::is_control),
        "Give the simulation a name of one to forty characters."
    );
    let folder = submitted_folder(home, &req.agent, folder)?;
    let theme_id = match req.kind {
        Kind::Code => import_code(state, id, label, &folder)?,
        Kind::Office => import_office(state, id, label, req, &folder)?,
    };
    Ok((
        format!("{label} is available under Theme on Home."),
        Some(theme_id),
    ))
}

fn receipt(state: &AppState, home: &FsPath, directory: &FsPath, path: &FsPath) -> Receipt {
    let bytes = read(path, REQUEST_LIMIT);
    let id = request_identity(path, bytes.as_deref().unwrap_or(&[]));
    let raw = bytes.and_then(|bytes| Ok(serde_json::from_slice::<Value>(&bytes)?));
    let agent = raw
        .as_ref()
        .ok()
        .and_then(|req| req["agent"].as_str())
        .filter(|id| valid_agent(home, id))
        .map(str::to_string);
    let request_id = raw
        .as_ref()
        .ok()
        .and_then(|req| req["requestId"].as_str())
        .filter(|id| is_safe_id(id))
        .map(str::to_string);
    let result = raw
        .and_then(|value| Ok(serde_json::from_value::<Request>(value)?))
        .and_then(|req| handle(state, home, directory, &id, &req));
    match result {
        Ok((message, theme_id)) => Receipt {
            id,
            agent,
            ok: true,
            subject: if theme_id.is_some() {
                "[simulation added]"
            } else {
                "[simulation]"
            }
            .into(),
            message,
            theme_id,
            request_id,
        },
        Err(error) => Receipt {
            id,
            agent,
            ok: false,
            subject: "[simulation not taken]".into(),
            message: format!("{error:#}"),
            theme_id: None,
            request_id,
        },
    }
}

fn finish(state: &AppState, directory: &FsPath, source: &FsPath, result: Receipt) -> Result<()> {
    let bin = directory.join(if result.ok { ".done" } else { ".failed" });
    fs::create_dir_all(&bin)?;
    ensure!(
        fs::symlink_metadata(&bin)?.is_dir(),
        "The request outcome directory is linked."
    );
    let archive = bin.join(source.file_name().context("Missing request filename")?);
    if !archive.exists() {
        write_json(&archive, &result)?;
    }
    if let Some(agent) = &result.agent {
        let (message, fresh) = state.hive.lock().save_message(
            json!({
                "id":format!("simulation-{}",result.id), "to":agent, "act":"inform",
                "subject":result.subject, "body":result.message
            }),
            "simulation",
        )?;
        if fresh {
            state.emit("hive:message", message);
        }
    }
    fs::remove_file(source)?;
    if let Some(theme) = result.theme_id {
        state.emit(
            "simulation:added",
            json!({"id":theme, "agent":result.agent}),
        );
    } else if !result.ok && result.request_id.is_some() {
        state.emit(
            "simulation:failed",
            json!({"requestId":result.request_id, "agent":result.agent, "message":result.message}),
        );
    }
    Ok(())
}

fn scan(state: &AppState) -> Result<()> {
    let Some(home) = state.harness_home() else {
        return Ok(());
    };
    let directory = requests(&home);
    if !fs::symlink_metadata(&directory).is_ok_and(|m| m.is_dir()) {
        return Ok(());
    }
    let internal = directory.join(".processing");
    fs::create_dir_all(&internal)?;
    ensure!(
        fs::symlink_metadata(&internal)?.is_dir(),
        "The request processing directory is linked."
    );
    let mut claimed = 0;
    for entry in fs::read_dir(&directory)?.filter_map(|entry| entry.ok()) {
        let fname = entry.file_name();
        let Some(name) = fname
            .to_str()
            .filter(|s| base_name(s) && s.ends_with(".json"))
        else {
            continue;
        };
        if !entry.file_type().is_ok_and(|t| t.is_file()) {
            continue;
        }
        if entry
            .metadata()
            .ok()
            .and_then(|m| m.modified().ok())
            .and_then(|t| t.elapsed().ok())
            .is_some_and(|age| age < Duration::from_millis(750))
        {
            continue;
        }
        let destination = internal.join(name);
        if !destination.exists()
            && !directory.join(".done").join(name).exists()
            && !directory.join(".failed").join(name).exists()
        {
            fs::rename(entry.path(), destination)?;
            claimed += 1;
            if claimed >= 24 {
                break;
            }
        }
    }
    state.sync_hive_home();
    for entry in fs::read_dir(internal)?
        .filter_map(|entry| entry.ok())
        .filter(|entry| entry.file_type().is_ok_and(|t| t.is_file()))
        .take(4)
    {
        let name = entry.file_name();
        let file = entry.path();
        let result = [".done", ".failed"]
            .iter()
            .find_map(|d| decode(&directory.join(d).join(&name), REQUEST_LIMIT).ok())
            .unwrap_or_else(|| receipt(state, &home, &directory, &file));
        if let Err(err) = finish(state, &directory, &file, result) {
            tracing::warn!(%err, "could not complete simulation request");
        }
    }
    Ok(())
}

pub(crate) fn spawn_poller_until(
    state: AppState,
    mut shutdown: tokio::sync::watch::Receiver<bool>,
) {
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(Duration::from_secs(1));
        loop {
            tokio::select! {
                _ = interval.tick() => {}
                Ok(()) = shutdown.changed() => {
                    if *shutdown.borrow() {
                        break;
                    }
                }
            }
            if *shutdown.borrow() {
                break;
            }
            let Ok(guard) = state.maintenance.clone().try_read_owned() else {
                continue;
            };
            let lookup = state.clone();
            let _ = tokio::task::spawn_blocking(move || {
                let _guard = guard;
                if let Err(err) = scan(&lookup) {
                    tracing::warn!(%err, "could not scan simulation requests");
                }
            })
            .await;
        }
    });
}

pub fn office_root(data: &FsPath, input: &str) -> Option<PathBuf> {
    let id = input.strip_prefix("custom:own:").unwrap_or(input);
    let root = data.join("office-themes").join(id);
    (is_safe_id(id) && fs::symlink_metadata(&root).is_ok_and(|m| m.is_dir())).then_some(root)
}

fn office_asset(id: &str, file: &str) -> String {
    format!("/api/v1/simulations/office/{id}/art/{file}")
}

fn office_pictures(root: &FsPath, id: &str) -> serde_json::Map<String, Value> {
    let mut images = serde_json::Map::new();
    let mut folders = vec![root.to_path_buf()];
    while let Some(folder) = folders.pop() {
        for entry in fs::read_dir(folder).into_iter().flatten().flatten() {
            let Ok(metadata) = entry.file_type() else {
                continue;
            };
            let path = entry.path();
            let Some(relative) = path.strip_prefix(root).ok() else {
                continue;
            };
            if metadata.is_dir() && office_directory(&path, relative) {
                folders.push(path);
            } else if metadata.is_file()
                && let Some(file) = relative.to_str().filter(|file| picture_path(file))
            {
                images.insert(file.to_string(), json!(office_asset(id, file)));
            }
        }
    }
    images
}

pub fn read_office(data: &FsPath, input: &str) -> Option<Value> {
    let root = office_root(data, input)?;
    let id = root.file_name()?.to_str()?;
    if !root.join("manifest.json").is_file() {
        return decode(&root.join("theme.json"), JSON_LIMIT).ok();
    }
    let manifest: Value = decode(&root.join("manifest.json"), JSON_LIMIT).ok()?;
    let map: Value = decode(&root.join("map.json"), JSON_LIMIT).ok()?;
    let lines: Value = decode(&root.join("lines.json"), JSON_LIMIT).unwrap_or(Value::Null);
    let images = office_pictures(&root, id);
    let exchanges = lines.get("exchanges").cloned().unwrap_or(Value::Null);
    Some(
        json!({"ok":true,"manifest":manifest,"map":map,"pictures":images,"lines":lines,"exchanges":exchanges}),
    )
}

async fn art(State(state): State<AppState>, Path((id, file)): Path<(String, String)>) -> Response {
    let Some(root) = office_root(&state.data_dir, &id) else {
        return StatusCode::NOT_FOUND.into_response();
    };
    if !picture_path(&file) {
        return StatusCode::NOT_FOUND.into_response();
    }
    let Some(path) = safe_resolve(&root.to_string_lossy(), &file) else {
        return StatusCode::NOT_FOUND.into_response();
    };
    match tokio::task::spawn_blocking(move || read(&path, PNG_LIMIT)).await {
        Ok(Ok(bytes)) => (
            [
                (header::CONTENT_TYPE, "image/png"),
                (header::X_CONTENT_TYPE_OPTIONS, "nosniff"),
            ],
            bytes,
        )
            .into_response(),
        _ => StatusCode::NOT_FOUND.into_response(),
    }
}

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/simulations/pending", get(pending))
        .route("/api/v1/simulations/pending/{id}/seen", post(acknowledge))
        .route("/api/v1/simulations/office/{id}/art/{*file}", get(art))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn office_kits_keep_nested_cast_pictures() {
        let fixture = FsPath::new(env!("CARGO_MANIFEST_DIR"))
            .join("../../resources/simulation-presets/open-seas");
        let mut files = office_files(&fixture).unwrap();
        let mut manifest: Value = serde_json::from_slice(&files["manifest.json"]).unwrap();
        let avatar = manifest["cast"]["characters"][0]["avatar"]
            .as_str()
            .unwrap()
            .to_string();
        let headshot = manifest["cast"]["characters"][0]["headshot"]
            .as_str()
            .unwrap()
            .to_string();
        // The bundled preset's preview image is stored with the web assets.
        manifest.as_object_mut().unwrap().remove("cover");
        files.insert(
            "manifest.json".into(),
            serde_json::to_vec(&manifest).unwrap(),
        );
        assert!(validate_office(&files).is_ok());
        let pictures = office_pictures(&fixture, "kit");
        for file in [&avatar, &headshot] {
            assert_eq!(pictures[file], office_asset("kit", file));
        }
        files.remove(&avatar);
        assert!(
            validate_office(&files)
                .unwrap_err()
                .to_string()
                .contains(&avatar)
        );
    }
}
