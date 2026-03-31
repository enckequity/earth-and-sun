"use client";

import { Shield, Star, Wrench, Package } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { ScrollReveal } from "./ScrollReveal";

const luxuryServices = [
  {
    icon: Wrench,
    title: "Expert Diagnostics & Repair",
    description:
      "Factory-trained technicians who understand the precision engineering behind every Sub-Zero and Wolf appliance.",
  },
  {
    icon: Package,
    title: "Genuine Factory Parts",
    description:
      "We use only authentic Sub-Zero and Wolf replacement parts — never aftermarket substitutes that compromise performance.",
  },
  {
    icon: Shield,
    title: "Warranty-Approved Service",
    description:
      "As a factory authorized centre, our repairs preserve your manufacturer warranty. Unauthorized service can void it.",
  },
  {
    icon: Star,
    title: "Preventive Maintenance",
    description:
      "Scheduled maintenance programs designed specifically for Sub-Zero cooling systems and Wolf cooking equipment.",
  },
];

export function LuxurySection() {
  return (
    <section
      id="luxury"
      className="relative overflow-hidden bg-brand-950 py-24 lg:py-32"
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Copper accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-copper-500/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left: Content */}
          <div>
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-copper-500/30 bg-copper-500/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-copper-400">
                <Shield className="h-4 w-4" />
                Factory Authorized
              </span>

              <h2 className="mt-6 font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Sub-Zero & Wolf{" "}
                <span className="text-copper-400">Service Centre</span>
              </h2>

              <p className="mt-6 text-lg leading-relaxed text-slate-300">
                Your Sub-Zero refrigerator and Wolf range are precision
                instruments — engineered for decades of performance. They deserve
                factory-trained technicians with genuine parts, not a general
                repairman with aftermarket substitutes.
              </p>

              <p className="mt-4 text-lg leading-relaxed text-slate-300">
                As one of the{" "}
                <strong className="text-white">
                  few factory authorized service centers in the region
                </strong>
                , Earth & Sun delivers the expert care your luxury appliances
                demand. Sub-Zero refrigerators cost $5,000–$20,000+. Wolf ranges
                cost $3,000–$15,000+. Protect your investment with authorized
                service.
              </p>

              <a
                href={COMPANY.phoneHref}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-copper-500 px-7 py-4 text-base font-bold text-white shadow-lg shadow-copper-500/20 transition-all hover:bg-copper-600 hover:shadow-copper-500/40"
              >
                Schedule Sub-Zero / Wolf Service
              </a>
            </ScrollReveal>
          </div>

          {/* Right: Service grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {luxuryServices.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-copper-500/30 hover:bg-white/8">
                  <div className="inline-flex rounded-xl bg-copper-500/10 p-3 text-copper-400">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Appliance types served */}
        <ScrollReveal>
          <div className="mt-20 rounded-2xl border border-white/10 bg-white/5 p-8 lg:p-12">
            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
              Appliances We Service
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Sub-Zero Refrigerators & Freezers",
                "Sub-Zero Wine Storage",
                "Wolf Gas & Dual-Fuel Ranges",
                "Wolf Cooktops & Rangetops",
                "Wolf Built-In Ovens",
                "Wolf Outdoor Grills",
                "Wolf Ventilation Hoods",
                "Wolf Warming Drawers",
              ].map((appliance) => (
                <div
                  key={appliance}
                  className="flex items-center gap-3 text-sm text-slate-300"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-copper-500" />
                  {appliance}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
