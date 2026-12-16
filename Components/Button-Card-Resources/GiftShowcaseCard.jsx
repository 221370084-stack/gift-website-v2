"use client";

import { useState } from "react";
import Link from "next/link";
import GiftActionButtons from "./GiftActionButtons";

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#fdf2f7"/><text x="300" y="205" text-anchor="middle" fill="#9d2458" font-family="Georgia, serif" font-size="24">Gift</text></svg>`
  );

export default function GiftShowcaseCard({ item }) {
  const [src, setSrc] = useState(item?.image || FALLBACK_IMG);

  if (!item) return null;

  const detailUrl = item.href || `/Shop/${item.slug}`;

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-3.5 shadow-xs transition hover:-translate-y-1 hover:shadow-md">
      {/* 1. Upar Photo (Thori Lambi + Rounded Frame) */}
      <Link
        href={detailUrl}
        className="block h-72 w-full overflow-hidden rounded-2xl bg-pink-50 sm:h-80"
      >
        <img
          src={src}
          alt={item.title}
          onError={() => setSrc(FALLBACK_IMG)}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </Link>

      {/* 2. Neechay Alag Blocks: Title + Price Alag, Buttons Alag */}
      <div className="mt-3 flex flex-1 flex-col justify-between gap-3">
        <div className="rounded-2xl  px-4 py-3">
          <h3
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="text-lg font-bold text-[#1d1418] sm:text-xl"
          >
            <Link href={detailUrl} className="hover:text-[#9d2458]">
              {item.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm font-bold text-[#9d2458] sm:text-base">
            Rs. {item.price}
          </p>
        </div>

        <div className="rounded-2xl  p-2.5">
          <GiftActionButtons href={detailUrl} product={item} />
        </div>
      </div>
    </div>
  );
}