"use client";

import { useProducts } from "@/Components/Resources/ProductsContext";
import GiftShowcaseCard from "../../Components/Button-Card-Resources/GiftShowcaseCard";

export default function GiftBoxSection({ bannerImage = "/banner1.jpeg" }) {
  const { getByCategory } = useProducts();
  const giftBoxes = getByCategory("gift-boxes").slice(0, 4);

  return (
    <section className="w-full bg-[#F7F4EE] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Sirf Photo — Koi Color Overlay Nahi */}
        <div
          className="relative overflow-hidden rounded-2xl bg-cover bg-center px-6 py-8 sm:px-8 sm:py-10"
          style={{
            backgroundImage: `url("${bannerImage}")`,
          }}
        >
          <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-pink-900">
            Feeling Well &amp; Heartfelt
          </span>
          <h2
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="relative z-10 mt-1 text-3xl font-bold text-[#24161c] sm:text-4xl"
          >
            Gift Box
          </h2>
        </div>

        {/* 4 Gift Box Cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {giftBoxes.map((item) => (
            <GiftShowcaseCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}