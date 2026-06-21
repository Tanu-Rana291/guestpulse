"""Tiny runner to start the backend FastAPI app from the backend/ folder.

This ensures the backend package is importable when launched via the venv
python binary and provides a simple sqlite fallback for quick local runs.
"""
import os
import sys
from pathlib import Path

# Ensure backend directory is on sys.path so `import app` works reliably.
ROOT = Path(__file__).resolve().parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

# Provide a lightweight DB fallback so users can run without Postgres.
os.environ.setdefault("DATABASE_URL", f"sqlite:///{ROOT / 'test.db'}")

def main() -> None:
    try:
        import uvicorn

        # Import the FastAPI app
        from app.main import app

        # Disable the reloader so subprocesses don't fail to import `app`.
        uvicorn.run(app, host="0.0.0.0", port=int(os.environ.get("PORT", 8000)), reload=False)
    except Exception as e:
        print("Failed to start server:", e)


if __name__ == "__main__":
    main()
