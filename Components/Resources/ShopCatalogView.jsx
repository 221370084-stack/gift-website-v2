"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useProducts } from "@/Components/Resources/ProductsContext";
import GiftShowcaseCard from "@/Components/Button-Card-Resources/GiftShowcaseCard";

const CATEGORIES = [
  { id: "all", label: "All (20)" },
  { id: "gift-boxes", label: "Gift Boxes" },
  { id: "money-bouquets", label: "Money Bouquets" },
  { id: "gift-combos", label: "Gift Combos" },
  { id: "chocolate-bouquets", label: "Chocolate Bouquets" },
];

// Agar koi purana ya short slug URL mein aaye to exact category ID par map karega
function normalizeCategory(param) {
  const val = (param || "").toLowerCase().trim();
  if (val === "gift-box" || val === "gift-boxes") return "gift-boxes";
  if (val === "gift-combo" || val === "gift-combos") return "gift-combos";
  if (val === "bouquets" || val === "chocolate-bouquets") return "chocolate-bouquets";
  if (val === "money-bouquets") return "money-bouquets";
  return "all";
}

function CatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchQuery = (searchParams.get("search") || "").toLowerCase().trim();
  const categoryParam = searchParams.get("category");

  const { products } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState(() =>
    normalizeCategory(categoryParam)
  );

  // Jab bhi Navbar se naya ?category= route aaye, active pill ko sync karein
  useEffect(() => {
    setSelectedCategory(normalizeCategory(categoryParam));
  }, [categoryParam]);

  function handleSelectCategory(catId) {
    setSelectedCategory(catId);
    if (catId === "all") {
      router.push("/Shop");
    } else {
      router.push(`/Shop?category=${catId}`);
    }
  }

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery) ||
      item.occasions?.some((occ) => occ.toLowerCase().includes(searchQuery));

    return matchesCategory && matchesSearch;
  });

  function handleResetFilters() {
    setSelectedCategory("all");
    router.push("/Shop");
  }

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.id === selectedCategory)?.label || "Shop All Gifts";

  return (
    <section className="w-full bg-[#FFFFFF] px-6 py-14 text-[#1d1418]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-800">
              Gift Studio Collection
            </p>
            <h1
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="mt-1 text-3xl font-bold text-[#24161c] sm:text-4xl"
            >
              {searchQuery
                ? `Results for "${searchQuery}"`
                : selectedCategory === "all"
                ? "Shop All Gifts"
                : activeCategoryLabel}
            </h1>
          </div>

          <p className="text-xs font-medium text-pink-800 sm:text-sm">
            Showing {filteredProducts.length} of {products.length} items
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelectCategory(category.id)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "border-[#e85d96] bg-[#e85d96] text-white"
                    : "border-pink-200 bg-white text-stone-700 hover:border-pink-400"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-stone-700">
             No category found for this product.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 cursor-pointer rounded-lg border border-pink-300 bg-pink-50 px-4 py-2 text-xs font-bold text-[#3a1425] transition hover:bg-pink-100"
            >
              Reset Category Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <GiftShowcaseCard key={product.id} item={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ShopCatalogView() {
  return (
    <Suspense
      fallback={
        <div className="px-6 py-14 text-sm text-stone-600">
          Loading catalog...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
