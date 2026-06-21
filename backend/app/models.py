from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    raw_text = Column(Text, nullable=False)
    sentiment = Column(String(10), nullable=False)
    theme = Column(String(20), nullable=False)
    suggested_response = Column(Text, nullable=False)
    source = Column(String(50), default="manual")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
