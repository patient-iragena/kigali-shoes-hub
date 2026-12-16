"use client";

import React from "react";
import { Globe, ArrowRight } from "lucide-react";
import { SHIPPING_HEADLINE, SHIPPING_SUBLINE } from "@/lib/shipping-config";

interface WorldwideShippingBannerProps {
  onLearnMore: () => void;
}

export default function WorldwideShippingBanner({
  onLearnMore,
}: WorldwideShippingBannerProps) {
  return (
    <section
      aria-label="Worldwide shipping"
      className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-xs sm:flex-row sm:text-left"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <Globe className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-sm font-extrabold text-slate-900">
            {SHIPPING_HEADLINE} <span aria-hidden>🌍</span>
          </h3>
          <p className="text-xs text-slate-500">{SHIPPING_SUBLINE}</p>
        </div>
      </div>
      <button
        onClick={onLearnMore}
        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-100"
      >
        Shipping info
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}