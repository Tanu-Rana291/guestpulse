import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const FEATURES = [
  {
    title: "Sentiment at a glance",
    description: "Every review tagged positive, neutral, or negative the moment it's pasted in.",
  },
  {
    title: "Theme tagging",
    description: "Food, host, location, cleanliness, value, or experience — know what guests actually mean.",
  },
  {
    title: "Ready-to-send replies",
    description: "A drafted, specific response for each review — edit and send in seconds.",
  },
];

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
        <h2 className="text-2xl font-700 text-forest dark:text-sage mb-6">
          What this tool does
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <Card key={f.title} title={f.title} description={f.description} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
