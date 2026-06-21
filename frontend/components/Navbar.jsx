"use client";

import Link from "next/link";
import { useTheme } from "./ThemeProvider";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Review Tool" },
  { href: "/about", label: "About" },
  { href: "/login", label: "Staff Login" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-forest/10 dark:border-sand/10 bg-sand dark:bg-sand-dark sticky top-0 z-40">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-display text-xl font-700 text-forest dark:text-sage">
          Trishul Eco-Homestays
        </Link>

        <div className="hidden md:flex items-center gap-6 font-body text-sm">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-charcoal dark:text-sand hover:text-clay transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="rounded-full border border-forest/20 dark:border-sand/20 px-3 py-1.5 text-sm hover:bg-forest/5 dark:hover:bg-sand/10 transition-colors"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </nav>
    </header>
  );
}
