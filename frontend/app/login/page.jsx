"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input, Button } from "@/components/ui";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Auth wiring is out of scope for the MVP — staff tool is single-tenant for now.
  };

  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-sm px-4 sm:px-6 py-16">
        <h1 className="text-3xl font-700 text-forest dark:text-sage mb-6">Staff Login</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@trishuleco.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          <Button type="submit" variant="primary" size="md">
            Sign in
          </Button>
        </form>
      </section>
      <Footer />
    </main>
  );
}
