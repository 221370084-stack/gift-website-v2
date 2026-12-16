"use client";

import { useProducts } from "@/Components/Resources/ProductsContext";
import GiftShowcaseCard from "../../Components/Button-Card-Resources/GiftShowcaseCard";

export default function MoneyBouquetsSection({ bannerImage = "/banner4.jpeg" }) {
  const { getByCategory } = useProducts();
  const moneyBouquets = getByCategory("money-bouquets").slice(0, 4);

  return (
    <section className="w-full bg-[#FFFFFF] px-6 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Sirf Photo — Koi Color Overlay Nahi */}
        <div
          className="relative overflow-hidden rounded-2xl bg-cover bg-center px-6 py-8 sm:px-8 sm:py-10"
          style={{
            backgroundImage: `url("${bannerImage}")`,
          }}
        >
          <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-pink-900">
            Blessings &amp; Milestones
          </span>
          <h2
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="relative z-10 mt-1 text-3xl font-bold text-[#24161c] sm:text-4xl"
          >
            Money Bouquets
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {moneyBouquets.map((item) => (
            <GiftShowcaseCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}