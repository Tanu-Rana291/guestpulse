from sqlalchemy.orm import Session

from app import models
from app.schemas import ClassificationResult


def save_classification(db: Session, result: ClassificationResult, source: str) -> models.Review:
    db_review = models.Review(
        raw_text=result.raw_text,
        sentiment=result.sentiment,
        theme=result.theme,
        suggested_response=result.suggested_response,
        source=source,
    )
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    return db_review


def list_reviews(db: Session, limit: int = 100):
    return (
        db.query(models.Review)
        .order_by(models.Review.created_at.desc())
        .limit(limit)
        .all()
    )
