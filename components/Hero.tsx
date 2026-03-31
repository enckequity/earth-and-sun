"use client";

import { Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { COMPANY } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-brand-950"
    >
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-950/90 via-brand-900/80 to-brand-950/95" />

      {/* Decorative copper line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-copper-500 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-copper-500/30 bg-copper-500/10 px-4 py-1.5 text-sm font-medium text-copper-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-copper-400" />
            Factory Authorized Sub-Zero & Wolf Service Centre
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-heading)] text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            From Your Furnace to{" "}
            <span className="text-copper-400">Your Sub-Zero</span> — We Service
            It All
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
          >
            5-Star Rated · Factory Authorized Sub-Zero & Wolf Service Centre ·
            Serving the Ohio Valley for 16+ Years
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href={COMPANY.phoneHref}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-copper-500 px-7 py-4 text-base font-bold text-white shadow-lg shadow-copper-500/25 transition-all hover:bg-copper-600 hover:shadow-copper-500/40"
            >
              <Phone className="h-5 w-5" />
              Schedule Service
            </a>
            <a
              href="#luxury"
              className="group inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/20 px-7 py-4 text-base font-semibold text-white transition-all hover:border-copper-400/50 hover:bg-white/5"
            >
              Sub-Zero & Wolf Owners
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center gap-8 border-t border-white/10 pt-8"
          >
            <div>
              <div className="text-3xl font-bold text-white">5.0★</div>
              <div className="text-sm text-slate-400">Google Rating</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-white">16+</div>
              <div className="text-sm text-slate-400">Years in Business</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <div className="text-3xl font-bold text-white">Ohio Valley</div>
              <div className="text-sm text-slate-400">Service Area</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
