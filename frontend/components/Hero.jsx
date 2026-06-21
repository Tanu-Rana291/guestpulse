import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 grid sm:grid-cols-2 gap-10 items-center">
      <div>
        <p className="uppercase tracking-widest text-clay text-xs font-semibold mb-3">
          Staff Tool
        </p>
        <h1 className="text-4xl sm:text-5xl font-700 text-forest dark:text-sage leading-tight">
          Read every guest review in seconds, not hours.
        </h1>
        <p className="mt-4 text-charcoal/80 dark:text-sand/80 max-w-md">
          Paste reviews from Google, Booking.com, or Airbnb. Get sentiment,
          theme, and a ready-to-send response for each — instantly.
        </p>
        <Link
          href="/dashboard"
          className="inline-block mt-8 bg-clay hover:bg-clay-dark text-sand px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Open the Review Tool
        </Link>
      </div>
      <div className="rounded-2xl bg-forest/5 dark:bg-sand/5 border border-forest/10 dark:border-sand/10 p-8">
        <div className="space-y-3 text-sm font-mono">
          <p className="text-positive">● positive · host</p>
          <p className="text-neutral">● neutral · value</p>
          <p className="text-negative">● negative · cleanliness</p>
        </div>
      </div>
    </section>
  );
}
