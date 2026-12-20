"""Choose retained registry versions before either provider deletes anything."""
import json
import os
import re
import sys


def plan(versions, keep, rollback):
    if keep < 1 or (rollback and not re.fullmatch("[0-9a-f]{40}", rollback)):
        raise ValueError("Invalid retention limit or rollback revision")
    recovery = f"sha-{rollback}" if rollback else None
    protected = set()
    newest = []
    ids = set()
    found = False
    for item in versions:
        key, tags = item["id"], item["tags"]
        if not key or key in ids or not isinstance(tags, list):
            raise ValueError("Invalid registry inventory")
        ids.add(key)
        if recovery and recovery in tags:
            found = True
            protected.add(key)
        if "latest" in tags or "amd64" in tags:
            protected.add(key)
        if tags:
            newest.append((item["date"], key))
    if rollback and not found:
        raise ValueError("Rollback tag missing. Skipping deletion.")
    if len(protected) > keep:
        raise ValueError("Protected versions exceed retention. Skipping deletion.")
    for _, key in sorted(newest, reverse=True):
        if len(protected) == keep:
            break
        protected.add(key)
    return {"retain": sorted(protected), "delete": sorted(ids - protected)}


if __name__ == "__main__":
    # GHCR versions are paged. ACR passes a normalized inventory directly.
    versions = ({"id": row["id"], "tags": row["metadata"]["container"]["tags"],
                 "date": row["created_at"]} for page in json.load(sys.stdin) for row in page)
    print(json.dumps(plan(versions, int(os.environ["KEEP"]), os.environ.get("ROLLBACK", ""))))
