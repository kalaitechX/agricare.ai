import io
from PIL import Image
from fastapi.testclient import TestClient

from ai_service import classifier
from main import app


def run_verification():
    # Ensure model is loaded synchronously for test
    loaded = classifier.load_model()
    assert loaded, f"Model failed to load: {classifier.error}"

    with TestClient(app) as client:
        # 1. Health & Model Info
        r = client.get("/api/health")
        assert r.status_code == 200, r.text
        health = r.json()
        assert health["model_available"] is True
        print("[PASS] /api/health:", health)

        r = client.get("/api/model-info")
        assert r.status_code == 200
        minfo = r.json()
        assert minfo["supported_class_count"] == 38
        print("[PASS] /api/model-info: 38 classes verified")

        # 2. Diseases endpoint
        r = client.get("/api/diseases")
        assert r.status_code == 200
        ddata = r.json()
        assert ddata["count"] >= 20
        print(f"[PASS] /api/diseases: {ddata['count']} disease treatment profiles")

        # 3. Invalid upload error handling
        r = client.post(
            "/api/predict",
            files={"file": ("not_an_image.txt", b"hello world", "text/plain")},
        )
        assert r.status_code == 400
        print("[PASS] /api/predict rejects invalid non-image with HTTP 400")

        # 4. Real prediction (local model) + SQLite history + delete cleanup
        img = Image.new("RGB", (224, 224), color=(50, 140, 55))
        buf = io.BytesIO()
        img.save(buf, format="JPEG")
        buf.seek(0)

        r = client.post(
            "/api/predict",
            params={"engine": "local"},
            files={"file": ("test_leaf.jpg", buf.getvalue(), "image/jpeg")},
        )
        assert r.status_code == 200, r.text
        pred = r.json()
        assert pred["model_available"] is True
        assert "crop" in pred and "disease_name" in pred and "confidence_pct" in pred
        assert len(pred["alternatives"]) == 3
        scan_id = pred["id"]
        print(
            f"[PASS] /api/predict: {pred['crop']} - {pred['disease_name']} ({pred['confidence_pct']}%)"
        )

        # Verify stats & history
        r = client.get("/api/stats")
        assert r.status_code == 200
        assert r.json()["total_scans"] >= 1
        print("[PASS] /api/stats:", r.json()["total_scans"], "total scans")

        r = client.get(f"/api/history/{scan_id}")
        assert r.status_code == 200
        assert "details" in r.json()
        print(f"[PASS] /api/history/{scan_id} detail fetched")

        # Clean up test scan so user starts fresh
        r = client.delete(f"/api/history/{scan_id}")
        assert r.status_code == 200 and r.json()["deleted"] is True
        print(f"[PASS] DELETE /api/history/{scan_id} cleaned up")

        # 5. Live Weather & Nearby Shops APIs
        rw = client.get("/api/weather", params={"location": "Thanjavur"})
        assert rw.status_code == 200
        wjson = rw.json()
        print("[PASS] /api/weather:", wjson.get("available"), wjson.get("location_name"), wjson.get("temperature_c"))

        rs = client.get("/api/shops", params={"location": "Coimbatore", "radius_m": 10000})
        assert rs.status_code == 200
        sjson = rs.json()
        print("[PASS] /api/shops:", sjson.get("available"), "found:", len(sjson.get("shops", [])))


if __name__ == "__main__":
    run_verification()

