"use client";

import { CheckCircle } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { AnimatedCounter } from "./AnimatedCounter";

const highlights = [
  "Factory Authorized Sub-Zero & Wolf Service Centre",
  "Complete HVAC sales, installation & service",
  "Commercial & residential refrigeration",
  "Emergency repair availability",
  "Friendly, personable team (yes, we are nice to your pets too)",
  "Serving the Ohio Valley for 16+ years",
];

export function About() {
  return (
    <section id="about" className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Image / Stats side */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80"
                  alt="HVAC technician performing professional service"
                  className="h-full w-full object-cover"
                  width={800}
                  height={600}
                />
              </div>

              {/* Floating stats card */}
              <div className="absolute -bottom-6 -right-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:-right-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-brand-800">
                      <AnimatedCounter end={16} suffix="+" />
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-500">
                      Years Experience
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-copper-600">
                      <AnimatedCounter end={5.0} decimals={1} suffix="★" />
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-500">
                      Google Rating
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Content side */}
          <ScrollReveal direction="right">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-copper-600">
                About Us
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
                Why the Ohio Valley Trusts Earth & Sun
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                For over 16 years, Earth & Sun, LLC has been keeping Wheeling
                homes and businesses comfortable year-round. We are not just
                another HVAC company — we are a full-service heating, cooling,
                and refrigeration provider with{" "}
                <strong className="text-brand-900">
                  factory authorization from Sub-Zero and Wolf
                </strong>
                .
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Our team approaches every job — from a furnace tune-up to a
                Sub-Zero rebuild — with the same dedication to quality and
                honesty. Our customers say we are friendly, professional, and
                even nice to their dogs. That is the kind of service you can
                expect from us.
              </p>

              <blockquote className="mt-8 border-l-4 border-copper-400 pl-5 italic text-slate-700">
                &ldquo;Anything on the Earth or under the sun.&rdquo;
                <span className="mt-1 block text-sm font-semibold not-italic text-brand-800">
                  — Our promise to you
                </span>
              </blockquote>

              <ul className="mt-8 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-copper-600" />
                    <span className="text-base text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
