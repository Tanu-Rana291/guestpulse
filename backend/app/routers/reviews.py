from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import crud
from app.database import get_db
from app.llm_service import classify_review
from app.schemas import ClassifyRequest, ClassifyResponse, ReviewOut

router = APIRouter()


@router.post("/classify", response_model=ClassifyResponse)
def classify(payload: ClassifyRequest, db: Session = Depends(get_db)):
    """
    Accepts a list of raw review strings (frontend splits the textarea
    on newlines before sending). Classifies each one via the LLM and
    persists the result.
    """
    saved = []
    for raw in payload.reviews:
        text = raw.strip()
        if not text:
            continue
        try:
            result = classify_review(text)
        except Exception as exc:
            raise HTTPException(status_code=502, detail=f"LLM classification failed: {exc}")
        saved.append(crud.save_classification(db, result, source=payload.source))

    if not saved:
        raise HTTPException(status_code=400, detail="No non-empty reviews provided")

    return ClassifyResponse(results=[ReviewOut.model_validate(r) for r in saved])


@router.get("", response_model=List[ReviewOut])
def get_reviews(limit: int = 100, db: Session = Depends(get_db)):
    return crud.list_reviews(db, limit=limit)
