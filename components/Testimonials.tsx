"use client";

import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { ScrollReveal } from "./ScrollReveal";

export function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-copper-600">
              Testimonials
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
              What Our Customers Say
            </h2>
            <div className="mx-auto mt-4 flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-6 w-6 fill-amber-400 text-amber-400"
                />
              ))}
              <span className="ml-2 text-lg font-bold text-brand-900">
                5.0
              </span>
              <span className="text-slate-500">on Google</span>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.06}>
              <div className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <Quote className="absolute top-6 right-6 h-8 w-8 text-slate-100" />
                <div className="flex gap-0.5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-700">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="font-semibold text-brand-900">{t.author}</div>
                  <div className="text-sm text-slate-500">{t.source}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
