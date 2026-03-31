"use client";

import { MapPin } from "lucide-react";
import { SERVICE_AREAS } from "@/lib/constants";
import { ScrollReveal } from "./ScrollReveal";

export function ServiceAreas() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-copper-600">
              Coverage
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
              Serving the Ohio Valley
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Keeping homes and businesses comfortable across West Virginia and
              Eastern Ohio. The Ohio Valley&apos;s only factory authorized Sub-Zero
              and Wolf service centre.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {SERVICE_AREAS.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                <MapPin className="h-3.5 w-3.5 text-copper-500" />
                {area}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <p className="mx-auto mt-8 max-w-3xl text-center text-base text-slate-500">
            We proudly serve Ohio County, Marshall County, and Brooke County in
            West Virginia, as well as Belmont County, Ohio. If you are within
            the greater Ohio Valley and need HVAC, refrigeration, or Sub-Zero &
            Wolf service, give us a call.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
