"use client";

import { Phone, Clock } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { ScrollReveal } from "./ScrollReveal";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-brand-800 py-20 lg:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, #c47a4a 0%, transparent 50%), radial-gradient(circle at 75% 50%, #c47a4a 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Do Not Sweat the Heat or Freeze in the Cold
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-200">
            Whether you need a furnace repair, AC installation, or factory
            authorized Sub-Zero & Wolf service — our team is ready to help. Call
            us today.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-3 rounded-xl bg-copper-500 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-copper-500/25 transition-all hover:bg-copper-600 hover:shadow-copper-500/40"
            >
              <Phone className="h-5 w-5" />
              {COMPANY.phone}
            </a>
            <div className="flex items-center gap-2 text-brand-200">
              <Clock className="h-5 w-5" />
              <span>Mon–Fri 7 AM – 5 PM · Emergency Service Available</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
