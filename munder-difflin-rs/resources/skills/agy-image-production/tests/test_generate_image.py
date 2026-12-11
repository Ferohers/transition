import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "generate-image.py"
spec = importlib.util.spec_from_file_location("generate_image", SCRIPT)
image = importlib.util.module_from_spec(spec)
spec.loader.exec_module(image)


class ArtifactSelectionTest(unittest.TestCase):
    def test_uses_unique_reported_path_for_multiple_provider_artifacts(self):
        with tempfile.TemporaryDirectory() as scratch:
            directory = Path(scratch)
            selected = directory / "press freedom.jpg"
            for path in (selected, directory / "preview.jpg", directory / "alternate.png"):
                path.touch()
            response = f"[Final export]({selected.as_uri()})\nExact path: `{selected}`"
            self.assertEqual(image.select_artifact(directory, response), selected)

    def test_recovers_and_exports_after_one_successful_provider_call(self):
        with tempfile.TemporaryDirectory() as scratch:
            root = Path(scratch).resolve()
            conversation = "9a972f16-1566-4feb-8b4d-ca522bd59f12"
            directory = root / ".gemini" / "antigravity-cli" / "brain" / conversation
            directory.mkdir(parents=True)
            selected = directory / "final.jpg"
            image.Image.new("RGB", (6, 8), "red").save(selected)
            (directory / "preview.jpg").touch()
            (directory / "alternate.jpg").touch()
            event = {"event": "result", "result": {
                "status": "SUCCESS", "conversation_id": conversation,
                "response": f"The generated image is [here]({selected.as_uri()}).",
            }}
            completed = image.subprocess.CompletedProcess([], 0, json.dumps(event), "")
            with patch.dict(os.environ, {"HOME": str(root), "MD_AGY_EFFORT": "cli-default"}):
                with patch.object(image.subprocess, "run", return_value=completed) as run:
                    source = image.generate("Mock artwork", "3:4")
                self.assertEqual(run.call_count, 1)
            output = root / "published" / "poster.png"
            image.export(source, output, "PNG", (8, 10))
            with image.Image.open(output) as exported:
                self.assertEqual(exported.size, (8, 10))
                self.assertEqual(exported.format, "PNG")
                red, green, blue, alpha = exported.getpixel((0, 0))
                self.assertGreater(red, 240)
                self.assertLess(green + blue, 12)
                self.assertEqual(alpha, 255)

    def test_rejects_ambiguous_or_outside_conversation_paths(self):
        with tempfile.TemporaryDirectory() as scratch:
            root = Path(scratch)
            directory = root / "conversation"
            directory.mkdir()
            first, second = directory / "image.png", directory / "preview.jpg"
            outside = root / "outside.jpg"
            for path in (first, second, outside):
                path.touch()
            linked = directory / "link.jpg"
            linked.symlink_to(outside)
            for response in (f"`{first}` `{second}`", f"`{outside}`", f"`{linked}`", "Success"):
                with self.subTest(response=response), self.assertRaisesRegex(ValueError, "artifact selection"):
                    image.select_artifact(directory, response)

    def test_falls_back_to_a_single_local_artifact(self):
        with tempfile.TemporaryDirectory() as scratch:
            directory = Path(scratch)
            expected = directory / "only.png"
            expected.touch()
            self.assertEqual(image.select_artifact(directory, "Success"), expected)


if __name__ == "__main__":
    unittest.main()
