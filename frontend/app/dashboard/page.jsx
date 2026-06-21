"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Loader, ToastProvider, useToast } from "@/components/ui";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const SENTIMENT_STYLES = {
  positive: "bg-positive/15 text-positive",
  neutral: "bg-neutral/15 text-neutral",
  negative: "bg-negative/15 text-negative",
};

function ClassifierTool() {
  const [reviewsText, setReviewsText] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleClassify = async () => {
    const reviews = reviewsText
      .split("\n")
      .map((r) => r.trim())
      .filter(Boolean);

    if (reviews.length === 0) {
      showToast("Paste at least one review first.", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/reviews/classify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviews, source: "manual" }),
      });

      if (!res.ok) throw new Error(`Request failed (${res.status})`);

      const data = await res.json();
      setResults(data.results);
      showToast(`Classified ${data.results.length} review(s).`, "success");
    } catch (err) {
      showToast(err.message || "Classification failed.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-700 text-forest dark:text-sage mb-2">
        Review Classifier
      </h1>
      <p className="text-charcoal/70 dark:text-sand/70 mb-6">
        Paste one or more guest reviews below, one per line.
      </p>

      <textarea
        value={reviewsText}
        onChange={(e) => setReviewsText(e.target.value)}
        placeholder={"The room was spotless and the host was so welcoming!\nFood was average, expected more for the price.\n..."}
        rows={8}
        className="w-full rounded-lg border border-forest/20 dark:border-sand/20 bg-white/60 dark:bg-white/5 px-3 py-2 text-sm text-charcoal dark:text-sand placeholder:text-charcoal/40 dark:placeholder:text-sand/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-clay"
      />

      <div className="mt-4 flex items-center gap-4">
        <Button onClick={handleClassify} disabled={loading} variant="primary" size="md">
          {loading ? "Classifying…" : "Classify Reviews"}
        </Button>
        {loading && <Loader size="sm" label="Calling the model…" />}
      </div>

      {results.length > 0 && (
        <div className="mt-10 overflow-x-auto rounded-xl border border-forest/10 dark:border-sand/10">
          <table className="w-full text-sm">
            <thead className="bg-forest/5 dark:bg-sand/5 text-left">
              <tr>
                <th className="px-4 py-3 font-semibold text-forest dark:text-sage">Review</th>
                <th className="px-4 py-3 font-semibold text-forest dark:text-sage">Sentiment</th>
                <th className="px-4 py-3 font-semibold text-forest dark:text-sage">Theme</th>
                <th className="px-4 py-3 font-semibold text-forest dark:text-sage">Suggested Response</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id} className="border-t border-forest/10 dark:border-sand/10 align-top">
                  <td className="px-4 py-3 max-w-xs text-charcoal/90 dark:text-sand/90">{r.raw_text}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${SENTIMENT_STYLES[r.sentiment]}`}>
                      {r.sentiment}
                    </span>
                  </td>
                  <td className="px-4 py-3 capitalize text-charcoal/80 dark:text-sand/80">{r.theme}</td>
                  <td className="px-4 py-3 max-w-sm text-charcoal/80 dark:text-sand/80">{r.suggested_response}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function DashboardPage() {
  return (
    <main>
      <Navbar />
      <ToastProvider>
        <ClassifierTool />
      </ToastProvider>
      <Footer />
    </main>
  );
}
