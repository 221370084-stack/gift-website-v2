import { Truck, Clock, PackageCheck } from "lucide-react";

const DELIVERY_TRANSPARENCY_ITEMS = [
  {
    id: "same-day-delivery",
    icon: "truck",
    title: "Same Day Delivery",
    description:
      "Order before 1 PM for same day delivery on fresh roses or night order.",
  },
  {
    id: "standard-delivery",
    icon: "clock",
    title: "Custom Orders",
    description:
      "Customer orders deliver in 2–3 days with careful handling.",
  },
  {
    id: "free-delivery",
    icon: "package",
    title: "Free Delivery",
    description:
      "Free delivery across Rs. 5,999 orders.",
  },
];

function DeliveryIcon({ name }) {
  if (name === "clock") {
    return <Clock className="h-5 w-5 text-[#d9387a]" strokeWidth={2} />;
  }
  if (name === "package") {
    return <PackageCheck className="h-5 w-5 text-[#d9387a]" strokeWidth={2} />;
  }
  return <Truck className="h-5 w-5 text-[#d9387a]" strokeWidth={2} />;
}

export default function DeliveryTransparencySection() {
  return (
    <section className="w-full bg-[#FFFFFF] px-6 py-16 text-[#1d1418]">
      <div className="mx-auto max-w-6xl bg-white">
        <div className="mb-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pink-700">
            Clear &amp; Honest Shipping
          </p>
          <h2
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="mt-1 text-3xl font-bold text-[#1d1418] sm:text-4xl"
          >
            Delivery Transparency
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {DELIVERY_TRANSPARENCY_ITEMS.map((box) => (
            <div
              key={box.id}
              className="flex flex-col items-center justify-center rounded-3xl border border-pink-200/80 bg-white px-6 py-8 text-center shadow-xs"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
                <DeliveryIcon name={box.icon} />
              </div>

              <h3
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="mt-4 text-lg font-bold text-[#1d1418]"
              >
                {box.title}
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-relaxed text-stone-600 sm:text-sm">
                {box.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}