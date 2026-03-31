"use client";

import {
  Thermometer,
  Flame,
  Snowflake,
  Wrench,
  Refrigerator,
  Award,
  Wind,
  Siren,
  ShoppingBag,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { ScrollReveal } from "./ScrollReveal";

const iconMap: Record<string, React.ElementType> = {
  Thermometer,
  Flame,
  Snowflake,
  Wrench,
  Refrigerator,
  Award,
  Wind,
  Siren,
  ShoppingBag,
};

export function Services() {
  return (
    <section id="services" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-copper-600">
              What We Do
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Complete HVAC, refrigeration, and luxury appliance service for the
              Ohio Valley. From routine maintenance to emergency repairs — we
              handle it all.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            const isLuxury = service.id === "subzero-wolf";

            return (
              <ScrollReveal key={service.id} delay={i * 0.05}>
                <div
                  className={`group relative rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    isLuxury
                      ? "border-copper-200 bg-gradient-to-br from-copper-50 to-white shadow-md hover:shadow-copper-200/50"
                      : "border-slate-200 bg-white hover:border-brand-200 hover:shadow-brand-100/50"
                  }`}
                >
                  <div
                    className={`inline-flex rounded-xl p-3 ${
                      isLuxury
                        ? "bg-copper-100 text-copper-700"
                        : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-xl font-bold text-brand-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                  {isLuxury && (
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-copper-700">
                      Factory Authorized →
                    </span>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
