"""
LLM service layer.

Wraps a single call to the Claude API that classifies one guest review
and returns sentiment, theme, and a suggested staff response — all in
one structured JSON call, to keep latency and cost low for batch use.
"""
import json
import os
from typing import Optional

try:
    import anthropic  # type: ignore
except Exception:
    anthropic = None  # type: ignore

from app.schemas import ClassificationResult

# Initialize client only if API key is provided and the anthropic lib is importable.
_api_key = os.getenv("ANTHROPIC_API_KEY")
client = None
if anthropic and _api_key:
    try:
        client = anthropic.Anthropic(api_key=_api_key)
    except Exception:
        client = None

MODEL = os.getenv("ANTHROPIC_MODEL", "claude-sonnet-4-6")

SYSTEM_PROMPT = """You are a hospitality review-analysis assistant for \
Trishul Eco-Homestays. For the guest review you are given, respond with \
ONLY a JSON object (no markdown fences, no preamble) with exactly these \
keys:

{
  "sentiment": "positive" | "neutral" | "negative",
  "theme": "food" | "host" | "location" | "cleanliness" | "value" | "experience",
  "suggested_response": "<one short, warm, specific sentence a staff member could send or adapt as a reply>"
}

Rules:
- "theme" is the SINGLE most prominent topic of the review.
- "suggested_response" must be one sentence, specific to what the guest said \
(thank them for a specific positive, or acknowledge + offer to fix a specific \
negative). Never generic ("Thank you for your feedback.").
- If the review is empty or not a genuine review, default to \
sentiment="neutral", theme="experience", and a response asking for more detail.
"""


def classify_review(raw_text: str) -> ClassificationResult:
    # If we have a working Anthropic client, use it. Otherwise fall back to a
    # tiny deterministic local classifier so the app can run offline for dev.
    if client and _api_key and "your-key-here" not in _api_key:
        try:
            message = client.messages.create(
                model=MODEL,
                max_tokens=300,
                system=SYSTEM_PROMPT,
                messages=[{"role": "user", "content": raw_text}],
            )

            text = "".join(
                block.text for block in message.content if block.type == "text"
            ).strip()

            # Defensive parsing in case the model wraps the JSON in fences anyway.
            if text.startswith("``"):
                text = text.strip("`")
                text = text.split("\n", 1)[1] if "\n" in text else text

            data = json.loads(text)

            return ClassificationResult(
                raw_text=raw_text,
                sentiment=data["sentiment"],
                theme=data["theme"],
                suggested_response=data["suggested_response"],
            )
        except Exception as e:
            print(f"Anthropic API call failed ({e}). Falling back to local classifier.")
    else:
        if client and _api_key and "your-key-here" in _api_key:
            print("Anthropic API key is placeholder. Using local fallback classifier.")

    # Local fallback classifier (simple heuristics):
    text = raw_text.strip()
    lower = text.lower()
    if not text:
        return ClassificationResult(
            raw_text=raw_text,
            sentiment="neutral",
            theme="experience",
            suggested_response="Could you please provide more details about your stay?",
        )

    # sentiment heuristics
    if any(w in lower for w in ["good", "great", "excellent", "wonderful", "amazing", "love", "spotless", "welcoming", "nice", "perfect", "comfortable", "friendly", "beautiful", "recommend"]):
        sentiment = "positive"
        suggested = "Thanks so much — we're delighted you enjoyed your stay!"
    elif any(w in lower for w in ["bad", "terrible", "awful", "poor", "disappointing", "hate"]):
        sentiment = "negative"
        suggested = "I'm sorry to hear that — we'd like to make this right, please contact us so we can help."
    else:
        sentiment = "neutral"
        suggested = "Thanks for your feedback — could you share a bit more detail?"

    # theme heuristics
    if any(w in lower for w in ["food", "breakfast", "meal", "dinner"]):
        theme = "food"
    elif any(w in lower for w in ["host", "hostel", "owner", "manager", "staff", "hosts"]):
        theme = "host"
    elif any(w in lower for w in ["clean", "dirty", "cleanliness", "towel", "bath"]):
        theme = "cleanliness"
    elif any(w in lower for w in ["location", "area", "near", "distance", "accessible"]):
        theme = "location"
    elif any(w in lower for w in ["price", "expensive", "cheap", "value", "cost"]):
        theme = "value"
    else:
        theme = "experience"

    return ClassificationResult(
        raw_text=raw_text,
        sentiment=sentiment,
        theme=theme,
        suggested_response=suggested,
    )
