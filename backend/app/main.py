from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers import reviews

# Create tables on startup (init.sql also runs on first Postgres boot;
# this is a safety net for local dev without Docker).
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Trishul Review Classifier API",
    description="Sentiment + theme classification for guest reviews",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(reviews.router, prefix="/api/reviews", tags=["reviews"])


@app.get("/health")
def health_check():
    return {"status": "ok"}
