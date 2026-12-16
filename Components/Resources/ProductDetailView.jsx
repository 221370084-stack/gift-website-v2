"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/Components/Resources/CartContext";
import { getProductBySlug } from "@/Components/Resources/ProductsContext";

export default function ProductDetailView({ slug, product: propProduct }) {
  const { addToCart } = useCart();
  const [selectedOption, setSelectedOption] = useState("");
  const [added, setAdded] = useState(false);

  const product = propProduct || getProductBySlug(slug);
  
  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-20 text-center text-[#1d1418]">
        <h1
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          className="text-2xl font-bold"
        >
          Product Not Found
        </h1>
        <Link
          href="/Shop"
          className="mt-4 inline-block rounded-lg border border-pink-300 bg-pink-100 px-4 py-2 text-xs font-bold text-[#3a1425]"
        >
          Back to Shop
        </Link>
      </section>
    );
  }

  const activeOption = selectedOption || product.options?.[0] || "Standard";

  function handleAddToCart() {
    addToCart(product, activeOption);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <section className="w-full bg-[#faf6f2] px-6 py-14 text-[#1d1418]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs md:grid-cols-12 md:p-9">
        <div className="overflow-hidden rounded-2xl bg-pink-50 md:col-span-6">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 w-full object-cover sm:h-[550px]"
          />
        </div>

        <div className="flex flex-col justify-between md:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-800">
              {product.category.replace("-", " ")} ·{" "}
              {product.occasions?.join(", ")}
            </p>

            <h1
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="mt-2 text-3xl font-bold text-[#24161c]"
            >
              {product.title}
            </h1>

            <p className="mt-2 text-xl font-bold text-[#9d2458]">
              Rs. {product.price}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {product.description}
            </p>

            {product.setIncludes?.length > 0 && (
              <div className="mt-5 border-t border-stone-100 pt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  Set Includes
                </p>
                <ul className="mt-2 space-y-1 text-xs text-stone-700 sm:text-sm">
                  {product.setIncludes.map((item, index) => (
                    <li key={index}>— {item}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.highlights?.length > 0 && (
              <div className="mt-4 border-t border-stone-100 pt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  Highlights
                </p>
                <ul className="mt-2 space-y-1 text-xs text-stone-700 sm:text-sm">
                  {product.highlights.map((point, index) => (
                    <li key={index}>— {point}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.options?.length > 0 && (
              <div className="mt-5 border-t border-stone-100 pt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                  Select Option
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium ${
                        activeOption === opt
                          ? "border-[#24161c] bg-[#24161c] text-white"
                          : "border-stone-300 bg-white text-stone-700"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-7 flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleAddToCart}
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="flex-1 cursor-pointer rounded-xl bg-[#e85d96] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#d64582]"
            >
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>

            <Link
              href="/Checkout"
              className="rounded-xl border border-pink-300 bg-pink-100 px-5 py-3 text-xs font-bold text-[#3a1425] transition hover:bg-pink-200 sm:text-sm"
            >
              Go to Cart
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}