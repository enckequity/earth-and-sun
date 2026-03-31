"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { COMPANY, NAV_LINKS } from "@/lib/constants";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-brand-900/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-3"
            aria-label="Earth & Sun, LLC — Home"
          >
            <Logo className="h-10 w-10" />
            <span
              className={`font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight transition-colors ${
                scrolled ? "text-brand-900" : "text-white"
              }`}
            >
              Earth & Sun
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-slate-700 hover:text-brand-700"
                    : "text-white/90 hover:text-white"
                }`}
              >
                <span className="relative">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-copper-500 transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={COMPANY.phoneHref}
              className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all sm:flex ${
                scrolled
                  ? "bg-brand-800 text-white hover:bg-brand-700"
                  : "bg-white text-brand-900 hover:bg-copper-50"
              }`}
            >
              <Phone className="h-4 w-4" />
              {COMPANY.phone}
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`rounded-lg p-2 lg:hidden ${
                scrolled ? "text-brand-900" : "text-white"
              }`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-20 z-40 bg-brand-950/98 backdrop-blur-lg lg:hidden"
          >
            <nav className="flex flex-col items-center gap-2 p-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="w-full rounded-xl px-6 py-4 text-center text-lg font-medium text-white transition-colors hover:bg-white/10"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href={COMPANY.phoneHref}
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-copper-500 px-6 py-4 text-lg font-bold text-white"
              >
                <Phone className="h-5 w-5" />
                {COMPANY.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
