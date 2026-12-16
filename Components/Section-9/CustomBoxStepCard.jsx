"use client";

import { useState } from "react";
import Link from "next/link";

const FALLBACK_STEP_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450"><rect width="600" height="450" fill="#f3efe8"/><rect x="170" y="110" width="260" height="170" rx="16" fill="#e2dbd0"/><text x="300" y="330" text-anchor="middle" fill="#1d3629" font-family="Georgia, serif" font-size="22">Custom Box Step</text></svg>`
  );

export default function CustomBoxStepCard({ step }) {
  const [imgSrc, setImgSrc] = useState(step?.image || FALLBACK_STEP_IMG);

  if (!step) return null;

  return (
    <Link
      href={step.href || "/custom-box"}
      className="group flex flex-col gap-3 transition duration-300 hover:-translate-y-1"
    >
      {/* 1. Separate Curved Photo Box (Top & Bottom Corners Rounded) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-xs transition duration-300 group-hover:shadow-md">
        <img
          src={imgSrc}
          alt={step.title}
          onError={() => setImgSrc(FALLBACK_STEP_IMG)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* 2. Separate Curved Text Box (All 4 Corners Rounded) */}
      <div className="rounded-2xl border border-stone-200/80 bg-white px-4 py-4 text-center shadow-xs transition duration-300 group-hover:shadow-md">
        <h3
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          className="text-base font-semibold text-[#132a1e] transition-colors group-hover:text-[#234835] sm:text-lg"
        >
          {step.title}
        </h3>
      </div>
    </Link>
  );
}