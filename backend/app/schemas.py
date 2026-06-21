from datetime import datetime
from typing import List, Literal
from pydantic import BaseModel, Field

Sentiment = Literal["positive", "neutral", "negative"]
Theme = Literal["food", "host", "location", "cleanliness", "value", "experience"]


class ClassifyRequest(BaseModel):
    # One review per line, pasted as a single textarea string,
    # OR an explicit list — frontend can send either.
    reviews: List[str] = Field(..., min_length=1, description="Raw review strings")
    source: str = "manual"


class ClassificationResult(BaseModel):
    raw_text: str
    sentiment: Sentiment
    theme: Theme
    suggested_response: str


class ReviewOut(ClassificationResult):
    id: int
    source: str
    created_at: datetime

    class Config:
        from_attributes = True


class ClassifyResponse(BaseModel):
    results: List[ReviewOut]
