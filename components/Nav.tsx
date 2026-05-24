"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Nav({ name }: { name: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF7F2]/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-4 flex items-center justify-between">
        <span
          className="font-[family-name:var(--font-display)] font-bold text-xl text-[#1A0A09]"
        >
          {name}
        </span>
        <Link
          href="/builds"
          className="text-sm font-medium text-[#C0392B] hover:text-[#7B241C] transition-colors flex items-center gap-1"
        >
          My AI Builds →
        </Link>
      </div>
    </nav>
  );
}
