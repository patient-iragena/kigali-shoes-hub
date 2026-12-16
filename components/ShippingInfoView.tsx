"use client";

import React from "react";
import { Globe, MessageCircle, Truck } from "lucide-react";
import {
  SHIPPING_CARRIERS,
  SHIPPING_HEADLINE,
  SHIPPING_NOTE,
  SHIPPING_REGIONS,
  SHIPPING_STEPS,
} from "@/lib/shipping-config";

interface ShippingInfoViewProps {
  whatsappUrl: string;
  onBack: () => void;
}

export default function ShippingInfoView({
  whatsappUrl,
  onBack,
}: ShippingInfoViewProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <button
        onClick={onBack}
        className="mb-6 text-xs font-semibold text-slate-500 hover:text-black"
      >
        ← Back to shop
      </button>

      <div className="mb-2 flex items-center gap-3">
        <Globe className="h-6 w-6 text-black" />
        <h2 className="text-2xl font-black text-slate-900">
          {SHIPPING_HEADLINE}
        </h2>
      </div>
      <p className="mb-8 text-xs text-slate-500">
        Shipping information for customers outside Rwanda.
      </p>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SHIPPING_REGIONS.map((r) => (
          <div
            key={r.name}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <h3 className="mb-1 text-sm font-extrabold text-slate-900">
              {r.name}
            </h3>
            <p className="mb-3 text-xs leading-relaxed text-slate-500">
              {r.countries}
            </p>
            <dl className="space-y-1 text-[11px]">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">Delivery time</dt>
                <dd className="font-semibold text-slate-700">
                  {r.estimatedDelivery ?? "Confirmed when you order"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">Shipping cost</dt>
                <dd className="font-semibold text-slate-700">
                  {r.estimatedCost ?? "Confirmed when you order"}
                </dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h3 className="mb-4 text-sm font-extrabold text-slate-900">
          How international orders work
        </h3>
        <ol className="space-y-3">
          {SHIPPING_STEPS.map((s, i) => (
            <li key={i} className="flex items-start gap-3 text-xs text-slate-700">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{s}</span>
            </li>
          ))}
        </ol>
        <p className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-[11px] text-slate-500">
          <Truck className="h-3.5 w-3.5 text-black" />
          Carriers: {SHIPPING_CARRIERS.join(" · ")}
        </p>
        <p className="mt-2 text-[11px] text-slate-400">{SHIPPING_NOTE}</p>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-slate-800"
      >
        <MessageCircle className="h-4 w-4" />
        Get a shipping quote on WhatsApp
      </a>
    </main>
  );
}