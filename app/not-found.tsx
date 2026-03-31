import Link from "next/link";
import { Phone } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-950 px-4 text-center">
      <Logo className="h-16 w-16" />
      <h1 className="mt-8 font-[family-name:var(--font-heading)] text-5xl font-extrabold text-white">
        404
      </h1>
      <p className="mt-4 text-xl text-slate-300">
        This page is out of service — but your HVAC does not have to be.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl bg-copper-500 px-6 py-3 font-bold text-white transition-colors hover:bg-copper-600"
        >
          Back to Home
        </Link>
        <a
          href={COMPANY.phoneHref}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-white/40"
        >
          <Phone className="h-4 w-4" />
          {COMPANY.phone}
        </a>
      </div>
    </div>
  );
}
