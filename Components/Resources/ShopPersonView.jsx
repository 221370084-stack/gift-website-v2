"use client";

import Link from "next/link";
import { useProducts } from "@/Components/Resources/ProductsContext";
import { SHOP_BY_PERSON } from "@/Components/Section4-byperson/personData";
import GiftShowcaseCard from "@/Components/Button-Card-Resources/GiftShowcaseCard";

export default function ShopPersonView({ personSlug }) {
  const { products } = useProducts();
  const activeSlug = (personSlug || "all-persons").toLowerCase().trim();

  const currentPerson = SHOP_BY_PERSON.find((p) => p.id === activeSlug);

  const matchedProducts =
    activeSlug === "all-persons"
      ? products.filter((item) => item.persons && item.persons.length > 0)
      : products.filter((item) => item.persons?.includes(activeSlug));

  const heading = currentPerson
    ? `Gifts ${currentPerson.title}`
    : activeSlug === "all-persons"
    ? "Shop by Person"
    : `Gifts For ${activeSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`;

  return (
    <section className="w-full bg-white px-6 py-14 text-[#1d1418]">
      <div className="mx-auto max-w-6xl">
        {/* Top Header + Count */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-800">
              Shop by Person
            </p>
            <h1
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="mt-1 text-2xl font-bold text-[#24161c] sm:text-4xl"
            >
              {heading}
            </h1>
            <p className="mt-2 text-sm font-medium text-pink-800">
              {matchedProducts.length} gifts found
            </p>
          </div>

          
        </div>

        {/* Person Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/Shop/Shopbyperson"
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
              activeSlug === "all-persons"
                ? "border-[#e85d96] bg-[#e85d96] text-white"
                    : "border-pink-200 bg-white text-stone-700 hover:border-pink-400"
            }`}
          >
            All Persons
          </Link>

          {SHOP_BY_PERSON.map((person) => {
            const isActive = person.id === activeSlug;
            return (
              <Link
                key={person.id}
                href={`/Shop/Shopbyperson/${person.id}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "border-[#e85d96] bg-[#e85d96] text-white"
                    : "border-pink-200 bg-white text-stone-700 hover:border-pink-400"
                }`}
              >
                <span aria-hidden="true">{person.emoji}</span>
                <span>{person.title}</span>
              </Link>
            );
          })}
        </div>

        {/* Products Grid (Cards click karke seedha /Shop/[slug] detail page par jayenge) */}
        {matchedProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-stone-700">
              No Gift Available for this Person.
            </p>
            <Link
              href="/Shop/Shopbyperson"
              className="mt-4 inline-block rounded-xl bg-[#E9E2D7] px-5 py-2.5 text-xs font-bold text-[#1d1418]"
            >
              Show All Person Gifts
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
