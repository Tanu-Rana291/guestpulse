export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-forest/10 dark:border-sand/10 mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-charcoal/70 dark:text-sand/70">
        <p>© {year} Trishul Eco-Homestays. Internal staff tool.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-clay">Instagram</a>
          <a href="#" className="hover:text-clay">Facebook</a>
          <a href="#" className="hover:text-clay">Contact</a>
        </div>
      </div>
    </footer>
  );
}
