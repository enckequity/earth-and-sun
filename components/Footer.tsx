import { Phone, MapPin, Clock, Shield } from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICE_AREAS } from "@/lib/constants";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer id="contact" className="bg-brand-950 pt-20 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                Earth & Sun
              </span>
            </div>
            <p className="mt-4 text-sm italic text-slate-400">
              &ldquo;{COMPANY.tagline}&rdquo;
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-copper-500/30 bg-copper-500/10 px-3 py-2 text-xs font-semibold text-copper-400">
              <Shield className="h-3.5 w-3.5" />
              Factory Authorized Sub-Zero & Wolf
            </div>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-slate-400">
              Contact
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 text-base text-white transition-colors hover:text-copper-400"
                >
                  <Phone className="h-4 w-4 text-copper-500" />
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-500" />
                {COMPANY.address.full}
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper-500" />
                <div>
                  <div>{COMPANY.hours.weekday}</div>
                  <div>{COMPANY.hours.weekend}</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-slate-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-slate-400">
              Service Areas
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              {SERVICE_AREAS.join(" · ")}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-slate-500">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved. ·
            Wheeling, WV
          </p>
        </div>
      </div>
    </footer>
  );
}
