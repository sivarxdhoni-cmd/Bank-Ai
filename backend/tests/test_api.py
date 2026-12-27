import re
from pathlib import Path

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json() == {"status": "healthy", "application": "BANK AI", "version": "1.0.0"}


def test_cors_allows_frontend_only():
    ok = client.get("/api/health", headers={"Origin": "http://localhost:5173"})
    assert ok.headers["access-control-allow-origin"] == "http://localhost:5173"
    bad = client.get("/api/health", headers={"Origin": "http://evil.example"})
    assert "access-control-allow-origin" not in bad.headers


def test_nine_modules():
    assert len(client.get("/api/modules").json()) == 9


def test_unknown_module_uses_error_shape():
    res = client.get("/api/modules/nope")
    assert res.status_code == 404
    assert res.json()["error"]["message"] == "Module not found"


def test_invalid_slug_rejected():
    res = client.get("/api/modules/BAD_1")
    assert res.status_code == 422
    assert res.json()["error"]["code"] == "validation_error"


def test_frontend_and_backend_module_slugs_match():
    source = Path(__file__).parents[2] / "frontend/src/utils/modules.ts"
    slugs = re.findall(r"slug: '([a-z-]+)'", source.read_text())
    assert slugs == [m["slug"] for m in client.get("/api/modules").json()]
