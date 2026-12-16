"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/Components/Resources/CartContext";

function parsePrice(rawPrice) {
  if (typeof rawPrice === "number") {
    return Number.isFinite(rawPrice) ? rawPrice : 0;
  }
  if (!rawPrice) return 0;
  const cleaned = String(rawPrice).replace(/[^0-9.]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function CartItemRow({ item, onUpdateQty, onRemove }) {
  const [imgSrc, setImgSrc] = useState(item?.image || FALLBACK_IMG);

  const unitPrice = parsePrice(item.price ?? item.cost ?? item.amount);
  const lineTotal = unitPrice * (Number(item.qty) || 1);

  return (
    <div className="flex gap-4 border-b border-stone-100 pb-4">
      <img
        src={imgSrc}
        alt={item.title}
        className="h-20 w-20 shrink-0 rounded-xl border border-pink-100 bg-pink-50 object-cover"
      />

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-sm font-bold leading-snug text-[#24161c]">
            {item.title}
          </h3>
          {item.option && item.option !== "Standard" && (
            <p className="mt-0.5 text-xs text-stone-500">
              Option: {item.option}
            </p>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#d9387a]">
            Rs. {lineTotal.toLocaleString()}
          </span>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-stone-200 px-1.5 py-0.5">
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, item.option, -1)}
                aria-label="Decrease quantity"
                className="cursor-pointer p-1 text-stone-600 hover:text-[#24161c]"
              >
                <Minus className="h-3 w-3" />
              </button>

              <span className="min-w-5 text-center text-xs font-bold">
                {item.qty}
              </span>

              <button
                type="button"
                onClick={() => onUpdateQty(item.id, item.option, 1)}
                aria-label="Increase quantity"
                className="cursor-pointer p-1 text-stone-600 hover:text-[#24161c]"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id, item.option)}
              className="cursor-pointer text-xs font-medium text-stone-500 underline-offset-2 hover:text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const {
    cartItems,
    totalCount,
    subtotal,
    isCartOpen,
    closeCart,
    updateQty,
    removeFromCart,
    
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]">
      <div
        onClick={closeCart}
        className="flex-1"
        aria-label="Close cart backdrop"
      />

      <aside className="flex h-full w-full max-w-md flex-col justify-between bg-white text-[#24161c] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-pink-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <h2
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="text-xl font-bold text-[#24161c]"
            >
              Your Cart
            </h2>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#e85d96] px-2 text-xs font-bold text-white">
              {totalCount}
            </span>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="cursor-pointer rounded-full p-1.5 text-stone-500 transition hover:bg-pink-50 hover:text-[#24161c]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-10 w-10 text-pink-300" />
              <p className="mt-3 text-sm font-semibold text-stone-700">
                Your Cart is Empty.
              </p>
              <Link
                href="/Shop"
                onClick={closeCart}
                className="mt-4 rounded-full bg-[#e85d96] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#d64582]"
              >
                Explore Gifts
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <CartItemRow
                key={`${item.id}-${item.option}`}
                item={item}
                onUpdateQty={updateQty}
                onRemove={removeFromCart}
              />
            ))
          )}
        </div>

        {/* Drawer Footer: Subtotal & View Cart & Order */}
        {cartItems.length > 0 && (
          <div className="border-t border-pink-100 bg-[#fffdfd] px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-stone-600">
                Subtotal
              </span>
              <span className="text-lg font-bold text-[#24161c]">
                Rs. {subtotal.toLocaleString()}
              </span>
            </div>

            <Link
              href="/Checkout"
              onClick={closeCart}
              className="mt-4 block w-full rounded-full bg-[#e85d96] px-6 py-3.5 text-center text-sm font-bold text-white shadow-sm transition hover:bg-[#d64582]"
            >
              View Cart &amp; Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}