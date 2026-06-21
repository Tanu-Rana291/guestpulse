-- Bootstrap schema for the Guest Review Sentiment Classifier

CREATE TABLE IF NOT EXISTS reviews (
    id              SERIAL PRIMARY KEY,
    raw_text        TEXT NOT NULL,
    sentiment       VARCHAR(10)  NOT NULL CHECK (sentiment IN ('positive', 'neutral', 'negative')),
    theme           VARCHAR(20)  NOT NULL CHECK (theme IN ('food', 'host', 'location', 'cleanliness', 'value', 'experience')),
    suggested_response TEXT NOT NULL,
    source          VARCHAR(50)  DEFAULT 'manual',   -- e.g. manual, google, booking.com
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_sentiment ON reviews (sentiment);
CREATE INDEX IF NOT EXISTS idx_reviews_theme ON reviews (theme);
