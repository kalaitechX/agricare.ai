import json
import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = Path(os.getenv("AGRICARE_DATA_DIR", str(BASE_DIR))).resolve()
DATA_DIR.mkdir(parents=True, exist_ok=True)
DB_PATH = DATA_DIR / "agricare.db"
UPLOADS_DIR = DATA_DIR / "uploads"
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    with get_connection() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS scan_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                created_at TEXT NOT NULL,
                image_filename TEXT NOT NULL,
                crop TEXT NOT NULL,
                disease_name TEXT NOT NULL,
                status TEXT NOT NULL,
                confidence REAL NOT NULL,
                low_confidence INTEGER NOT NULL DEFAULT 0,
                raw_label TEXT NOT NULL,
                model_id TEXT NOT NULL,
                alternatives_json TEXT NOT NULL,
                details_json TEXT
            )
            """
        )
        # Safe migration for existing databases created before details_json was added
        cols = [
            row["name"]
            for row in conn.execute("PRAGMA table_info(scan_history)").fetchall()
        ]
        if "details_json" not in cols:
            conn.execute("ALTER TABLE scan_history ADD COLUMN details_json TEXT")
        conn.commit()


def save_scan(
    image_filename: str,
    crop: str,
    disease_name: str,
    status: str,
    confidence: float,
    low_confidence: bool,
    raw_label: str,
    model_id: str,
    alternatives: List[Dict[str, Any]],
    details: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    created_at = datetime.now(timezone.utc).isoformat()
    alternatives_json = json.dumps(alternatives)
    details_json = json.dumps(details) if details is not None else None
    with get_connection() as conn:
        cursor = conn.execute(
            """
            INSERT INTO scan_history (
                created_at, image_filename, crop, disease_name, status,
                confidence, low_confidence, raw_label, model_id, alternatives_json, details_json
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                created_at,
                image_filename,
                crop,
                disease_name,
                status,
                confidence,
                1 if low_confidence else 0,
                raw_label,
                model_id,
                alternatives_json,
                details_json,
            ),
        )
        scan_id = cursor.lastrowid
        conn.commit()

    return {
        "id": scan_id,
        "created_at": created_at,
        "image_filename": image_filename,
        "image_url": f"/uploads/{image_filename}",
        "crop": crop,
        "disease_name": disease_name,
        "status": status,
        "confidence": confidence,
        "low_confidence": low_confidence,
        "raw_label": raw_label,
        "model_id": model_id,
        "alternatives": alternatives,
        "details": details,
    }


def _row_to_dict(row: sqlite3.Row) -> Dict[str, Any]:
    raw_details = row["details_json"] if "details_json" in row.keys() else None
    return {
        "id": row["id"],
        "created_at": row["created_at"],
        "image_filename": row["image_filename"],
        "image_url": f"/uploads/{row['image_filename']}",
        "crop": row["crop"],
        "disease_name": row["disease_name"],
        "status": row["status"],
        "confidence": row["confidence"],
        "low_confidence": bool(row["low_confidence"]),
        "raw_label": row["raw_label"],
        "model_id": row["model_id"],
        "alternatives": json.loads(row["alternatives_json"]),
        "details": json.loads(raw_details) if raw_details else None,
    }


def get_scans(limit: int = 100) -> List[Dict[str, Any]]:
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT * FROM scan_history ORDER BY id DESC LIMIT ?", (limit,)
        ).fetchall()
    return [_row_to_dict(r) for r in rows]


def get_scan_by_id(scan_id: int) -> Optional[Dict[str, Any]]:
    with get_connection() as conn:
        row = conn.execute(
            "SELECT * FROM scan_history WHERE id = ?", (scan_id,)
        ).fetchone()
    return _row_to_dict(row) if row else None


def delete_scan(scan_id: int) -> bool:
    with get_connection() as conn:
        row = conn.execute(
            "SELECT image_filename FROM scan_history WHERE id = ?", (scan_id,)
        ).fetchone()
        if not row:
            return False
        conn.execute("DELETE FROM scan_history WHERE id = ?", (scan_id,))
        conn.commit()

    image_path = UPLOADS_DIR / row["image_filename"]
    if image_path.exists():
        try:
            image_path.unlink()
        except OSError:
            pass
    return True


def clear_all_scans() -> int:
    with get_connection() as conn:
        rows = conn.execute("SELECT image_filename FROM scan_history").fetchall()
        count = len(rows)
        conn.execute("DELETE FROM scan_history")
        conn.commit()

    for row in rows:
        image_path = UPLOADS_DIR / row["image_filename"]
        if image_path.exists():
            try:
                image_path.unlink()
            except OSError:
                pass
    return count


def get_stats() -> Dict[str, Any]:
    with get_connection() as conn:
        total = conn.execute("SELECT COUNT(*) FROM scan_history").fetchone()[0]
        healthy = conn.execute(
            "SELECT COUNT(*) FROM scan_history WHERE status = 'healthy'"
        ).fetchone()[0]
        diseased = conn.execute(
            "SELECT COUNT(*) FROM scan_history WHERE status = 'diseased'"
        ).fetchone()[0]
        recent_rows = conn.execute(
            "SELECT * FROM scan_history ORDER BY id DESC LIMIT 5"
        ).fetchall()
        crop_rows = conn.execute(
            """
            SELECT crop, COUNT(*) as count
            FROM scan_history
            GROUP BY crop
            ORDER BY count DESC
            LIMIT 6
            """
        ).fetchall()

    return {
        "total_scans": total,
        "healthy_count": healthy,
        "diseased_count": diseased,
        "healthy_percentage": round((healthy / total) * 100, 1) if total > 0 else 0.0,
        "recent_scans": [_row_to_dict(r) for r in recent_rows],
        "top_crops": [{"crop": r["crop"], "count": r["count"]} for r in crop_rows],
    }

