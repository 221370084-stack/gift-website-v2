"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Check,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/Components/Resources/CartContext";

const FREE_DELIVERY_THRESHOLD = 5999;
const BASE_DELIVERY_FEE = 250;
const NIGHT_DELIVERY_FEE = 500;
const WHATSAPP_NUMBER = "923001234567"; // Apna WhatsApp number (92 + baghair 0 ke)

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fdf2f7"/><text x="100" y="106" text-anchor="middle" fill="#9d2458" font-family="Georgia, serif" font-size="18">Gift</text></svg>`
  );

function parsePrice(rawPrice) {
  if (typeof rawPrice === "number") {
    return Number.isFinite(rawPrice) ? rawPrice : 0;
  }
  if (!rawPrice) return 0;
  const cleaned = String(rawPrice).replace(/[^0-9.]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function toInputDate(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDayMonth(dateObj) {
  return dateObj.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

function formatShortDate(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function CheckoutView() {
  const pathname = usePathname();
  const { cartItems, subtotal, updateQty, removeFromCart, clearCart } =
    useCart();

  // Order recipient mode: "receiver" | "myself"
  const [recipientMode, setRecipientMode] = useState("receiver");
  const [senderName, setSenderName] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const city = "Gujranwala";

  // Gujranwala delivery slot: "same-day" | "night"
  const [gujranwalaSlot, setGujranwalaSlot] = useState("same-day");

  // Date states (useEffect mein set honge taake Next.js 16 current-time error na aaye)
  const [dateOptions, setDateOptions] = useState([]);
  const [currentDateLabel, setCurrentDateLabel] = useState("");
  const [selectedDateMode, setSelectedDateMode] = useState("tomorrow");
  const [customDate, setCustomDate] = useState("");

  const [giftInstructions, setGiftInstructions] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Browser mount hone par live current date calculate karein
  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const dayAfter = new Date(today);
    dayAfter.setDate(today.getDate() + 2);

    const options = [
      {
        id: "today",
        label: `Today (${formatDayMonth(today)})`,
        iso: toInputDate(today),
      },
      {
        id: "tomorrow",
        label: `Tomorrow (${formatDayMonth(tomorrow)})`,
        iso: toInputDate(tomorrow),
      },
      {
        id: "day-after",
        label: formatDayMonth(dayAfter),
        iso: toInputDate(dayAfter),
      },
    ];

    setDateOptions(options);
    setCurrentDateLabel(formatDayMonth(today));
    setCustomDate((prev) => prev || options[1].iso);
  }, []);

  // Route change ya naya item cart mein aane par orderPlaced reset karein
  useEffect(() => {
    setOrderPlaced(false);
  }, [pathname]);

  useEffect(() => {
    if (cartItems.length > 0) {
      setOrderPlaced(false);
    }
  }, [cartItems.length]);

  const activeDeliveryDate =
    selectedDateMode === "custom"
      ? customDate || dateOptions[0]?.iso || ""
      : dateOptions.find((d) => d.id === selectedDateMode)?.iso ||
        dateOptions[1]?.iso ||
        dateOptions[0]?.iso ||
        "";

  const isFreeBaseDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const isNightSelected = gujranwalaSlot === "night";

  const baseDeliveryCost = isFreeBaseDelivery ? 0 : BASE_DELIVERY_FEE;
  const nightExtraCost = isNightSelected ? NIGHT_DELIVERY_FEE : 0;
  const totalDeliveryCost = baseDeliveryCost + nightExtraCost;
  const grandTotal = subtotal + totalDeliveryCost;

  function buildWhatsAppMessage() {
    const effectiveReceiver =
      recipientMode === "myself" ? receiverName || senderName : receiverName;

    const lines = [
      "*Gift Studio — New Order*",
      "",
      "*Items:*",
      ...cartItems.map((item) => {
        const unitPrice = parsePrice(item.price ?? item.cost ?? item.amount);
        const lineTotal = unitPrice * (Number(item.qty) || 1);
        const optText =
          item.option && item.option !== "Standard" ? ` (${item.option})` : "";
        return `• ${item.title}${optText} × ${item.qty} — Rs. ${lineTotal.toLocaleString()}`;
      }),
      "",
      `*Order For:* ${recipientMode === "myself" ? "Myself" : "Receiver"}`,
      `*Sender:* ${senderName}`,
      `*Receiver:* ${effectiveReceiver}`,
      `*Phone:* ${contactNumber}`,
      `*Delivery Date:* ${formatShortDate(activeDeliveryDate)}`,
      `*City:* ${city}`,
      `*Gujranwala Slot:* ${
        gujranwalaSlot === "night"
          ? "Night Delivery (+ Rs. 500)"
          : "Same-Day Delivery"
      }`,
      `*Address:* ${address}`,
    ];

    if (giftInstructions.trim()) {
      lines.push(`*Gift Instructions:* ${giftInstructions.trim()}`);
    }

    lines.push(
      "",
      `*Subtotal:* Rs. ${subtotal.toLocaleString()}`,
      `*Delivery:* ${
        totalDeliveryCost === 0
          ? "Free"
          : `Rs. ${totalDeliveryCost.toLocaleString()}`
      }`,
      `*Total:* Rs. ${grandTotal.toLocaleString()}`
    );

    return lines.join("\n");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const message = buildWhatsAppMessage();
    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
    clearCart();
    setOrderPlaced(true);
  }

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <section className="min-h-[70vh] w-full bg-[#f8f5f0] px-6 py-20 text-[#1d1418]">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#ece5dc] bg-white p-10 text-center shadow-xs">
          <ShoppingBag className="mx-auto h-12 w-12 text-pink-300" />

          <Link
            href="/Shop"
            className="mt-6 inline-block rounded-full bg-[#e85d96] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#d64582]"
          >
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  if (orderPlaced) {
    return (
      <section className="flex min-h-[75vh] w-full items-center justify-center bg-[#f8f5f0] px-6 py-20 text-[#24161c]">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#dfd3be] bg-[#f3ede2] text-[#b9975b]">
            <Check className="h-7 w-7 stroke-[2]" />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#b9975b]">
            ORDER PLACED
          </p>

          <h1
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="mt-3 text-3xl font-normal text-[#1e3d34] sm:text-4xl"
          >
            Thank you for your order
          </h1>

          <div className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#5c5a55] sm:text-[15px]">
            <p>Your Order is Received.</p>
            <p>Our team will confirm your gift shortly.</p>
          </div>

          <div className="mt-8">
            <Link
              href="/Shop"
              onClick={() => setOrderPlaced(false)}
              className="inline-block rounded-full bg-[#e85d96] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#d64582]"
            >
              Back to Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#f8f5f0] px-6 py-12 text-[#1d1418]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-800">
            Gift Studio Checkout
          </p>
          <h1
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="mt-1 text-3xl font-bold text-[#24161c] sm:text-4xl"
          >
            Cart &amp; Delivery Details
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Cart Products List */}
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
              <h2
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="text-xl font-bold text-[#24161c]"
              >
                Your Cart Items ({cartItems.length})
              </h2>

              <div className="mt-5 divide-y divide-stone-100">
                {cartItems.map((item) => {
                  const unitPrice = parsePrice(
                    item.price ?? item.cost ?? item.amount
                  );
                  const lineTotal = unitPrice * (Number(item.qty) || 1);

                  return (
                    <div
                      key={`${item.id}-${item.option}`}
                      className="flex gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <img
                        src={item.image || FALLBACK_IMG}
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMG;
                        }}
                        className="h-20 w-20 shrink-0 rounded-xl border border-pink-100 bg-pink-50 object-cover"
                      />

                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-[#24161c]">
                            {item.title}
                          </h3>
                          {item.option && item.option !== "Standard" && (
                            <p className="mt-0.5 text-xs text-stone-500">
                              Option: {item.option}
                            </p>
                          )}
                        </div>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#d9387a]">
                            Rs. {lineTotal.toLocaleString()}
                          </span>

                          <div className="flex items-center gap-2">
                            <div className="flex items-center rounded-full border border-stone-200 px-1.5 py-0.5">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQty(item.id, item.option, -1)
                                }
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
                                onClick={() =>
                                  updateQty(item.id, item.option, 1)
                                }
                                aria-label="Increase quantity"
                                className="cursor-pointer p-1 text-stone-600 hover:text-[#24161c]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id, item.option)}
                              className="cursor-pointer text-xs font-medium text-stone-500 hover:text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Delivery Form & Order Summary */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-6"
          >
            {/* Recipient Choice: Send to Receiver vs Myself */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">
                Who is this order for?
              </label>
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setRecipientMode("receiver")}
                  className={`cursor-pointer rounded-xl border px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm ${
                    recipientMode === "receiver"
                      ? "border-[#e85d96] bg-pink-50 text-[#8c1d4c]"
                      : "border-stone-200 bg-white text-stone-700 hover:border-pink-200"
                  }`}
                >
                  Send to Receiver
                </button>

                <button
                  type="button"
                  onClick={() => setRecipientMode("myself")}
                  className={`cursor-pointer rounded-xl border px-4 py-2.5 text-left text-xs font-bold transition sm:text-sm ${
                    recipientMode === "myself"
                      ? "border-[#e85d96] bg-pink-50 text-[#8c1d4c]"
                      : "border-stone-200 bg-white text-stone-700 hover:border-pink-200"
                  }`}
                >
                  Send to Myself
                </button>
              </div>
            </div>

            {/* Sender & Receiver Names */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  Sender Name *
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-[#24161c] focus:border-[#e85d96] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  Receiver Name{" "}
                  {recipientMode === "receiver" ? "*" : "(Optional)"}
                </label>
                <input
                  type="text"
                  required={recipientMode === "receiver"}
                  value={
                    recipientMode === "myself" && !receiverName
                      ? senderName
                      : receiverName
                  }
                  onChange={(e) => setReceiverName(e.target.value)}
                  placeholder={
                    recipientMode === "myself"
                      ? "Apna naam ya khali chhor dein"
                      : "Receiver full name"
                  }
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-[#24161c] focus:border-[#e85d96] focus:outline-none"
                />
              </div>
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-xs font-semibold text-stone-700">
                Contact Number *
              </label>
              <input
                type="tel"
                required
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="03XX-XXXXXXX"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-[#24161c] focus:border-[#e85d96] focus:outline-none"
              />
            </div>

            {/* Surprise / Delivery Date (Contact Number ke bilkul neechay + Live Current Date) */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs font-semibold text-stone-700">
                  Surprise / Delivery Date
                </label>
                {currentDateLabel && (
                  <span className="text-[11px] font-medium text-stone-500">
                    Current Date: {currentDateLabel}
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                {dateOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedDateMode(opt.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      selectedDateMode === opt.id
                        ? "border-[#e85d96] bg-[#e85d96] text-white"
                        : "border-stone-200 bg-white text-stone-700 hover:border-pink-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setSelectedDateMode("custom")}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedDateMode === "custom"
                      ? "border-[#24161c] bg-[#24161c] text-white"
                      : "border-stone-200 bg-white text-stone-700 hover:border-pink-300"
                  }`}
                >
                  Select Custom Date
                </button>
              </div>

              {selectedDateMode === "custom" && (
                <div className="mt-2.5">
                  <input
                    type="date"
                    min={dateOptions[0]?.iso}
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-[#24161c] focus:border-[#e85d96] focus:outline-none sm:text-sm"
                  />
                </div>
              )}
            </div>

            {/* Gujranwala Specific Delivery Options */}
            <div>
              <div className="rounded-2xl border border-pink-200 bg-pink-50/60 p-3.5">
                <p className="text-xs font-bold text-[#3a1425]">
                  Gujranwala Delivery Slot
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setGujranwalaSlot("same-day")}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                      gujranwalaSlot === "same-day"
                        ? "border-[#e85d96] bg-[#e85d96] text-white"
                        : "border-pink-200 bg-white text-[#24161c]"
                    }`}
                  >
                    Same-Day Delivery
                    <span className="mt-0.5 block text-[11px] font-medium opacity-90">
                      {isFreeBaseDelivery
                        ? "Free (Order Rs. 5,999+)"
                        : `Rs. ${BASE_DELIVERY_FEE}`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGujranwalaSlot("night")}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                      gujranwalaSlot === "night"
                        ? "border-[#24161c] bg-[#24161c] text-white"
                        : "border-pink-200 bg-white text-[#24161c]"
                    }`}
                  >
                    Night Delivery
                    <span className="mt-0.5 block text-[11px] font-medium opacity-90">
                      + Rs. {NIGHT_DELIVERY_FEE} extra
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <label className="block text-xs font-semibold text-stone-700">
                Delivery Address *
              </label>
              <textarea
                rows={2}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House/flat no, street, sector/area, landmark"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-[#24161c] focus:border-[#e85d96] focus:outline-none"
              />
            </div>

            {/* Optional Gift Instructions */}
            <div>
              <label className="block text-xs font-semibold text-stone-700">
                Gift Instructions{" "}
                <span className="font-normal text-stone-400">(Optional)</span>
              </label>
              <textarea
                rows={2}
                value={giftInstructions}
                onChange={(e) => setGiftInstructions(e.target.value)}
                placeholder="Birthday card message, surprise call before arrival, or timing note..."
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm text-[#24161c] focus:border-[#e85d96] focus:outline-none"
              />
            </div>

            {/* Free Delivery >= 5999 Notice Below Subtotal */}
            <div className="rounded-2xl border border-stone-100 bg-[#faf6f2] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600">Subtotal</span>
                <span className="font-bold text-[#24161c]">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-stone-600">
                  Delivery Charges
                  {isNightSelected ? " (Night Delivery + Rs. 500)" : ""}
                </span>
                <span className="font-bold text-[#24161c]">
                  {totalDeliveryCost === 0
                    ? "Free"
                    : `Rs. ${totalDeliveryCost.toLocaleString()}`}
                </span>
              </div>

              <p className="mt-2.5 flex items-start gap-1.5 text-xs font-medium text-[#9d2458]">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  {isFreeBaseDelivery
                    ? "Rs. 5,999 ya is se zyada ke order par delivery free hai—sirf Night Delivery select karne par + Rs. 500 extra charges lagenge."
                    : `Rs. ${FREE_DELIVERY_THRESHOLD.toLocaleString()} ke order par delivery free hai, lekin Night Delivery par + Rs. 500 extra charges apply honge.`}
                </span>
              </p>

              <div className="mt-3 flex items-center justify-between border-t border-stone-200 pt-3 text-base font-bold text-[#24161c]">
                <span>Total</span>
                <span className="text-[#d9387a]">
                  Rs. {grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="submit"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#e85d96] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#d64582]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Place Order via WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
