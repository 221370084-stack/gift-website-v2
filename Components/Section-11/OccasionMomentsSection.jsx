"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ALL_PRODUCTS, useProducts } from "@/Components/Resources/ProductsContext";

const OCCASION_TABS = [
  {
    id: "anniversary",
    tabLabel: "Anniversary",
    badge: "Most Loved for Couples",
    featuredSlug: "golden-hour-gift-box",
  },
  {
    id: "birthday",
    tabLabel: "Birthday",
    badge: "Trending Birthday Pick",
    featuredSlug: "sweet-celebration-combo",
  },
  {
    id: "wedding",
    tabLabel: "Wedding",
    badge: "Signature Wedding Gift",
    featuredSlug: "grand-bloom-cash-bouquet",
  },
  {
    id: "eid",
    tabLabel: "Eid",
    badge: "Festive Eid Favorite",
    featuredSlug: "grand-festive-combo",
  },
  {
    id: "graduation",
    tabLabel: "Graduation",
    badge: "Top Milestone Choice",
    featuredSlug: "golden-note-bouquet",
  },
  {
    id: "baby",
    tabLabel: "Baby",
    badge: "Sweet New Baby Blessing",
    featuredSlug: "heartfelt-bliss-box",
  },
];

const FALLBACK_OCCASION_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#ece8df"/><rect x="140" y="110" width="520" height="380" rx="24" fill="#dcd5c7"/><text x="400" y="315" text-anchor="middle" fill="#182b20" font-family="Georgia, serif" font-size="28">Occasion Gift</text></svg>`
  );

export default function OccasionMomentsSection() {
  const productsCtx = useProducts();
  const productList = productsCtx?.products || ALL_PRODUCTS;

  const moments = useMemo(() => {
    return OCCASION_TABS.map((tab) => {
      const matchedProduct =
        productList.find((item) => item.slug === tab.featuredSlug) ||
        productList.find((item) => item.occasions?.includes(tab.id)) ||
        productList[0];

      return {
        ...tab,
        product: matchedProduct,
      };
    });
  }, [productList]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSlug, setFailedSlug] = useState(null);

  const currentTab = moments[activeIndex] || moments[0];
  const currentProduct = currentTab.product;
  const detailHref = `/Shop/${currentProduct.slug}`;

  const displayImg =
    failedSlug === currentProduct.slug
      ? FALLBACK_OCCASION_IMG
      : currentProduct.image || FALLBACK_OCCASION_IMG;

  function selectOccasion(index) {
    setActiveIndex(index);
  }

  function handlePrev() {
    const nextIndex =
      activeIndex === 0 ? moments.length - 1 : activeIndex - 1;
    selectOccasion(nextIndex);
  }

  function handleNext() {
    const nextIndex =
      activeIndex === moments.length - 1 ? 0 : activeIndex + 1;
    selectOccasion(nextIndex);
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#f7f5f0] px-6 py-20 text-[#182b20]">
      <div className="mx-auto max-w-6xl">
        {/* Top Heading */}
        <h2
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          className="text-center text-3xl font-bold tracking-tight text-[#16291e] sm:text-5xl"
        >
          Gifts Made for Every Moment
        </h2>

        {/* 6 Occasion Tabs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {moments.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectOccasion(idx)}
                className={`cursor-pointer rounded-full border px-5 py-2 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? "border-[#16291e] bg-[#16291e] text-white shadow-xs"
                    : "border-stone-300/90 bg-white/80 text-stone-700 hover:border-stone-400 hover:bg-white"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Main Split Showcase Card + Left/Right Arrows */}
        <div className="relative mt-9">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous occasion"
            className="absolute top-1/2 -left-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm transition hover:bg-stone-50 sm:-left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next occasion"
            className="absolute top-1/2 -right-3 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm transition hover:bg-stone-50 sm:-right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-stone-200/80 bg-[#fbfaf7] shadow-sm md:grid-cols-12">
            {/* Left Side: Product Photo */}
            <Link
              href={detailHref}
              className="relative block min-h-[280px] overflow-hidden bg-stone-100 sm:min-h-[360px] md:col-span-6"
            >
              <img
                src={displayImg}
                alt={currentProduct.title}
                onError={() => setFailedSlug(currentProduct.slug)}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </Link>

            {/* Right Side: Best Product Details from ALL_PRODUCTS */}
            <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                  {currentTab.badge}
                </p>

                <h3
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  className="mt-2 text-2xl font-bold text-[#16291e] sm:text-4xl"
                >
                  <Link href={detailHref} className="hover:opacity-80">
                    {currentProduct.title}
                  </Link>
                </h3>

                <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
                  {currentProduct.description}
                </p>

                {currentProduct.highlights?.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs text-stone-700 sm:text-sm">
                    {currentProduct.highlights.map((point, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4d6b53]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-stone-200/80 pt-5">
                <Link
                  href={detailHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#5f7d65] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4c6751] sm:text-sm"
                >
                  <span>Buy This Gift</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <span className="text-base font-bold text-[#16291e] sm:text-lg">
                  Rs. {currentProduct.price}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dots Indicator */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {moments.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectOccasion(idx)}
              aria-label={`Select ${item.tabLabel}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                idx === activeIndex
                  ? "w-5 bg-stone-500"
                  : "w-2 bg-stone-300 hover:bg-stone-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}