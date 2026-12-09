"""Check both supported Flask development entrypoints without opening sockets."""

import os
from pathlib import Path
import runpy
import unittest
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[2]
ENTRYPOINTS = (ROOT / "app.py", ROOT / "api/app.py")


class StartupTests(unittest.TestCase):
    def test_development_defaults_to_loopback(self):
        for entrypoint in ENTRYPOINTS:
            with self.subTest(entrypoint=entrypoint.name):
                with patch.dict(os.environ, {"PORT": "5000", "DEBUG": "False"}):
                    os.environ.pop("FLASK_HOST", None)
                    with patch("flask.Flask.run") as serve:
                        runpy.run_path(str(entrypoint), run_name="__main__")
                    serve.assert_called_once_with(
                        host="127.0.0.1", port=5000, debug=False
                    )

    def test_explicit_interface_override(self):
        for entrypoint in ENTRYPOINTS:
            with self.subTest(entrypoint=entrypoint.name):
                with patch.dict(os.environ, {
                    "FLASK_HOST": "127.0.0.2", "PORT": "5050", "DEBUG": "False"
                }):
                    with patch("flask.Flask.run") as serve:
                        runpy.run_path(str(entrypoint), run_name="__main__")
                    serve.assert_called_once_with(
                        host="127.0.0.2", port=5050, debug=False
                    )

    def test_health_endpoint(self):
        for entrypoint in ENTRYPOINTS:
            with self.subTest(entrypoint=entrypoint.name):
                namespace = runpy.run_path(str(entrypoint), run_name="health_test")
                response = namespace["app"].test_client().get("/api/health")
                self.assertEqual(response.status_code, 200)
                self.assertEqual(response.json["status"], "healthy")
                self.assertEqual(response.json["version"], "1.0.0")
                self.assertIsInstance(response.json["timestamp"], str)


if __name__ == "__main__":
    unittest.main()
