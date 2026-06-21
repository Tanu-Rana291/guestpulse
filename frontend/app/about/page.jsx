import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <h1 className="text-3xl font-700 text-forest dark:text-sage mb-4">About this tool</h1>
        <p className="text-charcoal/80 dark:text-sand/80">
          Trishul Eco-Homestays receives guest reviews across multiple
          platforms. This internal tool helps staff quickly understand
          sentiment and themes across reviews, and draft consistent,
          specific responses — without reading every review line by line.
        </p>
      </section>
      <Footer />
    </main>
  );
}
