"use client";

import Link from "next/link";
import { useProducts } from "@/Components/Resources/ProductsContext";
import { OCCASIONS } from "@/Components/Section2-Ossociation/occasionData"; // Apne occasionsData path se match kar lein
import GiftShowcaseCard from "@/Components/Button-Card-Resources/GiftShowcaseCard";

export default function ShopOccasionView({ occasionSlug }) {
  const { products } = useProducts();
  const activeSlug = (occasionSlug || "all-occasions").toLowerCase().trim();

  const currentOccasion = OCCASIONS.find((o) => o.id === activeSlug);

  const matchedProducts =
    activeSlug === "all-occasions"
      ? products.filter((item) => item.occasions && item.occasions.length > 0)
      : products.filter((item) => item.occasions?.includes(activeSlug));

  const heading = currentOccasion
    ? `${currentOccasion.title} Gifts`
    : activeSlug === "all-occasions"
    ? "Shop by Occasion"
    : `${activeSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} Gifts`;

  return (
    <section className="w-full bg-white px-6 py-14 text-[#1d1418]">
      <div className="mx-auto max-w-6xl">
        {/* Top Header + Count */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
              Shop by Occasion
            </p>
            <h1
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="mt-1 text-3xl font-bold text-[#24161c] sm:text-4xl"
            >
              {heading}
            </h1>
            <p className="mt-2 text-sm font-medium text-stone-600">
              {matchedProducts.length} gifts found
            </p>
          </div>

          
        </div>

        {/* Occasion Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/Shop/Shopbyoccasion"
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeSlug === "all-occasions"
                ? "border-[#1d1418] bg-[#E9E2D7] text-[#1d1418]"
                : "border-stone-200 bg-white text-stone-700 hover:border-stone-400"
            }`}
          >
            All Occasions
          </Link>

          {OCCASIONS.map((occ) => {
            const isActive = occ.id === activeSlug;
            return (
              <Link
                key={occ.id}
                href={`/Shop/Shopbyoccasion/${occ.id}`}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "border-[#1d1418] bg-[#E9E2D7] text-[#1d1418]"
                    : "border-stone-200 bg-white text-stone-700 hover:border-stone-400"
                }`}
              >
                {occ.title}
              </Link>
            );
          })}
        </div>

        {/* Products Grid */}
        {matchedProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-stone-700">
              No Occasion for this product.
            </p>
            <Link
              href="/Shop/Shopbyoccasion"
              className="mt-4 inline-block rounded-xl bg-[#E9E2D7] px-5 py-2.5 text-xs font-bold text-[#1d1418]"
            >
              Show All Occasion Gifts
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {matchedProducts.map((product) => (
              <GiftShowcaseCard key={product.id} item={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
