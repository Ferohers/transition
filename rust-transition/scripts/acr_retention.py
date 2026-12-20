"""Azure registry transport for the shared retention policy."""
import base64
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

from retention import plan

acr = os.environ["ACR_SERVER"].strip().lower()
repo = os.environ["ACR_REPO"].strip().strip("/")
keep = int(os.environ["KEEP"])
conn = os.environ.get("ACR_CONN", "duman-acr")

docker_dir = os.environ.get("DOCKER_CONFIG") or os.path.expanduser("~/.docker")
cfg_path = os.path.join(docker_dir, "config.json")
with open(cfg_path, "r", encoding="utf-8") as fh:
    auths = json.load(fh).get("auths", {})

entry = auths.get(acr) or auths.get(f"https://{acr}") or {}
basic_b64 = entry.get("auth")
if not basic_b64 and entry.get("username") and entry.get("password"):
    raw = f"{entry['username']}:{entry['password']}".encode("utf-8")
    basic_b64 = base64.b64encode(raw).decode("ascii")
if not basic_b64:
    raise RuntimeError(f"Missing Docker credentials for {acr} in {cfg_path}")

def http_json(url, headers=None, method="GET"):
    req = urllib.request.Request(url, headers=headers or {}, method=method)
    with urllib.request.urlopen(req, timeout=30) as resp:
        body = resp.read()
        if resp.headers.get("Link"):
            raise RuntimeError("Incomplete ACR inventory. Skipping deletion.")
        return json.loads(body.decode("utf-8")) if body else {}

def acr_token(scope):
    q = urllib.parse.urlencode({"service": acr, "scope": scope})
    data = http_json(
        f"https://{acr}/oauth2/token?{q}",
        headers={"Authorization": f"Basic {basic_b64}"},
    )
    tok = data.get("access_token") or data.get("token")
    if not tok:
        raise RuntimeError(f"Empty ACR OAuth2 token for scope {scope}")
    return tok

try:
    read_tok = acr_token(f"repository:{repo}:metadata_read")
    listing = http_json(
        f"https://{acr}/acr/v1/{repo}/_manifests?orderby=timedesc&n=100",
        headers={"Authorization": f"Bearer {read_tok}"},
    )
except urllib.error.HTTPError as exc:
    if exc.code == 404 and not os.environ.get("ROLLBACK"):
        print(f"Repository {repo} not found on {acr}; nothing to prune.")
        sys.exit(0)
    raise

manifests = listing.get("manifests") or []
# Never delete from a partial inventory. A retained index may refer to
# untagged manifests outside a page or vice versa.
if listing.get("link") or len(manifests) >= 100:
    raise RuntimeError("Incomplete ACR inventory. Skipping deletion.")
versions = ({"id": m["digest"], "tags": m.get("tags") or [],
             "date": m.get("lastUpdateTime") or m.get("createdTime") or ""} for m in manifests)
retained = plan(versions, keep, os.environ.get("ROLLBACK", ""))["retain"]
protected = set(retained)

if retained:
    pull_tok = acr_token(f"repository:{repo}:pull")
    accept = ", ".join([
        "application/vnd.oci.image.index.v1+json",
        "application/vnd.docker.distribution.manifest.list.v2+json",
        "application/vnd.docker.distribution.manifest.v2+json",
        "application/vnd.oci.image.manifest.v1+json",
    ])
    pending = list(retained)
    while pending:
        digest = pending.pop()
        doc = http_json(
            f"https://{acr}/v2/{repo}/manifests/{digest}",
            headers={"Authorization": f"Bearer {pull_tok}", "Accept": accept},
        )
        for child in doc.get("manifests", []):
            if child["digest"] not in protected:
                protected.add(child["digest"])
                pending.append(child["digest"])

to_delete = [m for m in manifests if m.get("digest") and m["digest"] not in protected]
if not to_delete:
    print(f"Retained ACR digests ({len(retained)}): {', '.join(retained)}")
    sys.exit(0)

del_tok = acr_token(f"repository:{repo}:delete")
for item in to_delete:
    digest = item["digest"]
    tags = item.get("tags") or ["untagged"]
    print(f"Deleting old ACR manifest {digest} (tags: {', '.join(tags)})")
    req = urllib.request.Request(
        f"https://{acr}/v2/{repo}/manifests/{digest}",
        headers={"Authorization": f"Bearer {del_tok}"},
        method="DELETE",
    )
    try:
        with urllib.request.urlopen(req, timeout=30):
            pass
    except urllib.error.HTTPError as exc:
        if exc.code in (401, 403):
            raise RuntimeError(f"ACR delete denied on {acr}/{repo} for {conn}") from exc
        if exc.code != 404:
            raise

print(f"Retained ACR digests ({len(retained)}): {', '.join(retained)}")
