"""Offline contracts for both hosted pipelines. Never contact a registry or Docker."""
from contextlib import redirect_stdout
import io
import json
import os
from pathlib import Path
import runpy
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch

from retention import plan

ROOT = Path(__file__).resolve().parents[2]


class Pipelines(unittest.TestCase):
    def test_image_steps(self):
        for name in (".azure/duman-office-image.yml", ".github/workflows/remote-ai-image.yml"):
            with self.subTest(name=name):
                workflow = (ROOT / name).read_text()
                self.assertNotIn("sh rust-transition/deployment/smoke.sh\n", workflow,
                                 "read-only smoke cannot start the CI fixture")
                phases = ["build", "smoke", "ui", "verify", "publish"]
                commands = [line.strip().split("ci-image.sh ", 1)[1] for line in workflow.splitlines()
                            if "ci-image.sh " in line]
                self.assertEqual([c for c in commands if c in phases], phases)
                self.assertNotIn("docker push ", workflow)
                self.assertNotIn("runUiSmoke", workflow)

    def test_source_steps(self):
        for name in (".azure/rust-jobs.yml", ".github/workflows/ci.yml"):
            with self.subTest(name=name):
                ci = (ROOT / name).read_text()
                for required in ("ubuntu-24.04", "macos-15", "verify.sh ci-rust", "verify.sh ci-browser"):
                    self.assertIn(required, ci)

    def test_azure_cache_targets_the_download_directory(self):
        ci = (ROOT / ".azure/rust-jobs.yml").read_text()
        self.assertIn("CARGO_HOME: $(Pipeline.Workspace)/.cargo", ci)
        self.assertIn("path: '$(CARGO_HOME)/registry'", ci)
        self.assertNotIn("path: 'rust-transition/target'", ci)

    def test_shared_web_and_release_gates(self):
        for path in ("azure-pipelines.yml", ".azure/duman-office-image.yml",
                     ".github/actions/office-web-check/action.yml"):
            self.assertIn("verify.sh ci-web", (ROOT / path).read_text())
        azure = (ROOT / ".azure/duman-office-image.yml").read_text()
        self.assertIn("template: rust-jobs.yml", azure)
        self.assertIn("dependsOn: Rust", azure)
        self.assertIn("SOURCE_TESTED_REVISION: $(Build.SourceVersion)", azure)
        self.assertIn("versionFilePath: rust-transition/web/.node-version", (ROOT / ".azure/node.yml").read_text())
        self.assertIn("condition: and(succeeded(), eq(variables['Agent.OS'], 'Linux'))",
                      (ROOT / ".azure/rust-jobs.yml").read_text())
        for path in (".azure/duman-office-image.yml", ".github/workflows/remote-ai-image.yml"):
            text = (ROOT / path).read_text()
            self.assertLess(text.index("ci-image.sh verify\n"), text.index("ci-image.sh publish\n"))
            self.assertLess(text.index("ci-image.sh verify-promotion"), text.index("ci-image.sh promote"))
            for artifact in ("browser-proof.jpg", "office-release.json"):
                self.assertIn(artifact, text)


SCRIPTS = ROOT / "rust-transition/scripts"
REV = "1" * 40
IMAGE = "sha256:" + "2" * 64


class HostedImage(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory(prefix="office ci ")
        self.addCleanup(scratch.cleanup)
        self.tmp = Path(scratch.name)
        self.env = dict(PATH=str(self.tmp), HOME=str(self.tmp), RUNNER_TEMP=str(self.tmp),
                        TF_BUILD="True", REVISION=REV, TEST_IMAGE=IMAGE,
                        IMAGE_SOURCE="https://example.test/repo", IMAGE_REPOSITORY="example.test/office",
                        IS_DEFAULT_BRANCH="true")
        # No real provider, Docker, sudo, package manager or network on the test PATH.
        for tool in ("bash", "dirname", "mktemp", "mv", "rm", "jq"):
            (self.tmp / tool).symlink_to(shutil.which(tool))
        for tool in ("docker", "cargo", "npm", "npx", "sudo", "sh"):
            stub = self.tmp / tool
            stub.write_text(r"""#!/bin/sh
set -eu
tool=${0##*/}
printf '%s %s\n' "$tool" "$*" >> "$RUNNER_TEMP/calls"
case "$tool $*" in
  "docker build "*)
    test "$DOCKER_CONFIG" != "stale" && test -d "$DOCKER_CONFIG" || exit 2 ;;
  "docker image inspect "*) echo "$TEST_IMAGE" ;;
  "docker compose "*"ps -q app") echo "abc" ;;
  "docker container inspect "*) echo "${RUNNING_IMAGE:-$TEST_IMAGE}" ;;
  "cargo run --locked -p md-release -- "*)
    printf '{"candidate":{"revision":"%s","image_id":"%s"}}\n' "$REVISION" "$TEST_IMAGE"
    exit "${DRILL_EXIT:-0}" ;;
  "sh deployment/smoke.sh --fixture")
    test "$COMPOSE_PROJECT_NAME" = remote-ai-ci
    test "$MD_OFFICE_HOME" = "$RUNNER_TEMP/office-home"
    test "$MD_SMOKE_RECREATE" = 1
    test "$MD_HOST_PORT" = 13110
    test "$MD_IMAGE" = duman-office:ci
    exit "${SMOKE_EXIT:-0}" ;;
  "npm run smoke")
    test "$OFFICE_SMOKE_URL" = http://127.0.0.1:13110
    test "$OFFICE_SMOKE_WORKSPACE" = /home/office/workspace
    echo "$OFFICE_SMOKE_SUITE" ;;
  "docker pull "*|"docker tag "*|"docker push "*|"sudo install "*|"npx playwright "*|"docker compose "*"exec -T app "*) ;;
  *) exit 3 ;;
esac
""")
            stub.chmod(0o700)
        self.report = self.tmp / "office-release.json"

    def step(self, phase, success=True, **env):
        result = subprocess.run([SCRIPTS / "ci-image.sh", phase], env={**self.env, **env},
                                text=True, capture_output=True)
        self.assertEqual(result.returncode == 0, success, (phase, result.stdout, result.stderr))
        return result.stdout

    def calls(self):
        return (self.tmp / "calls").read_text()

    def test_azure_and_github_publish_identical_verified_ids(self):
        for provider in ({"TF_BUILD": "True"}, {"GITHUB_ACTIONS": "true"}):
            with self.subTest(provider=provider):
                self.env.pop("TF_BUILD", None)
                self.env.update(provider)
                self.step("build", DOCKER_CONFIG="stale")
                self.step("smoke")
                self.step("verify")
                self.step("publish")
                calls = self.calls()
                self.assertIn("org.opencontainers.image.revision=" + REV, calls)
                self.assertIn("sh deployment/smoke.sh --fixture", calls)
                self.assertIn("exec -T app node --input-type=module", calls)
                self.assertIn("exec -T app sh -eu", calls)
                self.assertIn("browser-proof.jpg", calls)
                self.assertIn("cargo run --locked -p md-release -- " + REV + " " + IMAGE, calls)
                for tag in ("sha-" + REV, "latest", "amd64"):
                    self.assertIn(f"docker tag {IMAGE} example.test/office:{tag}", calls)
                self.assertEqual(calls.count("docker push"), 3)
                (self.tmp / "calls").unlink()

    def test_untrusted_setup_and_failed_smoke_stop(self):
        self.step("build", False, TF_BUILD="")
        self.step("build", False, REVISION="HEAD")
        self.step("smoke", False, RUNNER_TEMP="")
        self.assertFalse((self.tmp / "calls").exists())
        self.step("smoke", False, SMOKE_EXIT="7")
        self.assertNotIn("exec -T", self.calls())

    def test_exact_source_revision_required_for_package_suite(self):
        for proof in ("", "3" * 40, REV):
            result = self.step("ui", SOURCE_TESTED_REVISION=proof, OFFICE_SMOKE_SUITE="live")
            self.assertEqual(result.splitlines()[-1], "package" if proof == REV else "full")

    def test_mismatch_or_drill_failure_cannot_leave_publishable_report(self):
        self.step("build")
        self.step("verify")
        self.step("verify", False, RUNNING_IMAGE="sha256:" + "4" * 64)
        self.step("publish", False)
        self.step("verify", False, DRILL_EXIT="1")
        self.step("publish", False)
        self.assertFalse(self.report.exists())
        self.assertNotIn("docker push", self.calls())

    def test_wrong_report_and_branch(self):
        self.step("build")
        self.step("verify")
        self.step("publish", False, REVISION="5" * 40)
        self.step("publish", IS_DEFAULT_BRANCH="false")
        self.assertEqual(self.calls().count("docker push"), 2)
        self.assertNotIn("office:amd64", self.calls())
        (self.tmp / "built-id").write_text("wrong")
        self.step("publish", False)
        self.assertEqual(self.calls().count("docker push"), 2)

    def test_promotion_requires_prior_report_and_reverification(self):
        self.step("verify-promotion", False, LEGACY_BUILD="true")
        prior = self.tmp / "prior/office-release.json"
        prior.parent.mkdir()
        prior.write_text("fixture")
        self.step("verify-promotion", False, DRILL_EXIT="7")
        self.step("promote", False)
        self.step("verify-promotion")
        self.assertIn(f"md-release -- {REV} {IMAGE} {prior}", self.calls())
        self.step("promote")
        self.assertIn(f"docker tag {IMAGE} example.test/office:latest", self.calls())
        self.assertEqual(self.calls().count("docker push"), 1)
        self.assertNotIn("docker build", self.calls())


class Retention(unittest.TestCase):
    versions = [
        dict(id="old", date="1", tags=["sha-" + REV]),
        dict(id="newer", date="2", tags=["sha-" + "3" * 40]),
        dict(id="current", date="3", tags=["latest", "amd64"]),
        dict(id="untagged", date="4", tags=[]),
    ]

    def test_ghcr_paged_inventory(self):
        pages = [[{"id": i, "metadata":{"container":{"tags":v["tags"]}}, "created_at":v["date"]}]
                 for i, v in enumerate(self.versions, start=1)]
        result = subprocess.run(["python3", SCRIPTS / "retention.py"], input=json.dumps(pages),
                                env=dict(os.environ, KEEP="2", ROLLBACK=REV),
                                text=True, capture_output=True, check=True)
        self.assertEqual(json.loads(result.stdout), {"delete":[2, 4], "retain":[1, 3]})

    def test_rollback_and_tag_protection(self):
        self.assertEqual(plan(self.versions, 2, REV)["retain"], ["current", "old"])
        self.assertEqual(plan(self.versions, 2, "")["retain"], ["current", "newer"])
        for keep, revision in ((1, REV), (0, ""), (2, "missing"), (2, "4" * 40)):
            with self.assertRaises(ValueError):
                plan(self.versions, keep, revision)

    def test_acr_retains_index_children_and_aborts_on_failed_inspection(self):
        with tempfile.TemporaryDirectory() as directory:
            Path(directory, "config.json").write_text('{"auths":{"example.test":{"auth":"test"}}}')
            manifests = [dict(digest=v["id"], tags=v["tags"], lastUpdateTime=v["date"]) for v in self.versions]
            env = dict(ACR_SERVER="example.test", ACR_REPO="office", KEEP="2", ROLLBACK=REV,
                       DOCKER_CONFIG=directory)
            class Response(io.BytesIO):
                headers = {}

            def registry(request, **kwargs):
                path = request.full_url.split("?")[0]
                if request.get_method() == "DELETE":
                    deleted.append(path.rsplit("/", 1)[1])
                    return Response()
                if path.endswith("/token"):
                    return Response(b'{"access_token":"test"}')
                if path.endswith("/_manifests"):
                    return Response(json.dumps({"manifests": manifests}).encode())
                if path.endswith("/old"):
                    if fail:
                        raise OSError("index unavailable")
                    return Response(b'{"manifests":[{"digest":"untagged"}]}')
                return Response(b'{}')
            with patch.dict(os.environ, env, clear=True), patch("urllib.request.urlopen", registry), redirect_stdout(io.StringIO()):
                fail, deleted = True, []
                with self.assertRaises(OSError):
                    runpy.run_path(str(SCRIPTS / "acr_retention.py"))
                self.assertEqual(deleted, [])
                with patch.object(Response, "headers", {"Link": "more"}), self.assertRaises(RuntimeError):
                    runpy.run_path(str(SCRIPTS / "acr_retention.py"))
                self.assertEqual(deleted, [])
                fail = False
                runpy.run_path(str(SCRIPTS / "acr_retention.py"))
                self.assertEqual(deleted, ["newer"])


if __name__ == "__main__":
    unittest.main()
