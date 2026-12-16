"use client";

import React, { useState } from "react";
import { ArrowRight, Globe, ShieldCheck } from "lucide-react";

// Main hero photo. Put your own photo in the /public folder with this name.
const HERO_IMAGE = "/hero.jpg";

interface HeroBannerProps {
  /** Real product photos from the store (first three are used). */
  images: string[];
  onShopNewReleases: () => void;
  onHowToBuy: () => void;
}

export default function HeroBanner({
  images,
  onShopNewReleases,
  onHowToBuy,
}: HeroBannerProps) {
  const [heroFailed, setHeroFailed] = useState(false);
  const main = heroFailed ? images[0] : HERO_IMAGE;

  return (
    <section
      aria-label="Welcome"
      className="mb-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-50"
    >
      <div className="grid items-center gap-8 p-6 sm:p-10 md:grid-cols-2">
        <div className="space-y-5 text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
            Online sneaker store
          </span>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Authentic Sneakers Delivered to Your Door
          </h1>

          <p className="mx-auto max-w-md text-sm text-slate-500 md:mx-0">
            Pick your size, pay securely, and we deliver your sneakers to
            your door, in Rwanda and worldwide.
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row md:justify-start justify-center">
            <button
              onClick={onShopNewReleases}
              className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-slate-800"
            >
              Shop New Releases
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onHowToBuy}
              className="rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              How to buy
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1 text-[11px] font-medium text-slate-500 md:justify-start">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-black" /> Worldwide delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-black" /> Secure payment
            </span>
          </div>
        </div>

        {/* Main hero photo */}
        <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl bg-slate-200 lg:justify-self-center">
          {main && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={main}
              alt="Kigali Shoes Hub sneakers"
              className="block h-auto w-full"
              fetchPriority="high"
              onError={() => setHeroFailed(true)}
            />
          )}
        </div>
      </div>
    </section>
  );
}