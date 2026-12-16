"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/Components/Resources/CartContext";

export default function GiftActionButtons({ href, product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const targetHref = href || `/Shop/${product.slug}`;

  function handleAddToCart(e) {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="flex items-center gap-2.5">
      <Link
        href={targetHref}
        className="flex-1 rounded-xl border border-pink-300 bg-pink-50 px-3.5 py-2.5 text-center text-xs font-bold text-[#3a1425] transition hover:bg-pink-100 sm:text-sm"
      >
        Buy Now
      </Link>

      <button
        type="button"
        onClick={handleAddToCart}
        className="flex-1 cursor-pointer rounded-xl bg-[#e85d96] px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-[#d64582] sm:text-sm"
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}