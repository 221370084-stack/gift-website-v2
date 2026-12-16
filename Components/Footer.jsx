import Link from "next/link";
import { MapPin } from "lucide-react";

const INSTAGRAM_URL = "https://instagram.com/your_page_handle"; // Apna actual Instagram link lagayein

const SHOP_LINKS = [
  { label: "Shop All Products", href: "/Shop" },
  { label: "All Gifts", href: "/Shop" },
  { label: "Mini (3k – 5k)", href: "/Shop?range=3k-5k" },
  { label: "Starter (5k – 8k)", href: "/Shop?range=5k-8k" },
  { label: "Luxury (8k – 12k)", href: "/Shop?range=8k-12k" },
  { label: "Send from Abroad", href: "/Shop?tag=abroad" },
];

const OCCASION_LINKS = [
  { label: "Wedding", href: "/Shop/Shopbyoccasion/Wedding" },
  { label: "Eid", href: "/Shop/Shopbyoccasion/Eid" },
  { label: "Anniversary", href: "/Shop/Shopbyoccasion/Anniversary" },
  { label: "Nikkah", href: "/Shop/Shopbyoccasion/Nikkah" },
  { label: "Graduation", href: "/Shop/Shopbyoccasion/Graduation" },
  { label: "Baby Shower", href: "/Shop/Shopbyoccasion/Baby-Shower" },
  { label: "Housewarming", href: "/Shop/Shopbyoccasion/Housewarming" },
  { label: "Thank You", href: "/Shop/Shopbyoccasion/Thank-you" },
  { label: "Mother's Day", href: "/Shop/Shopbyoccasion/mothers-day" },
  { label: "Birthday", href: "/Shop/Shopbyoccasion/Birthday" },
];

const PERSON_LINKS = [
  { label: "Get Well Soon", href: "/Shop/Shopbyperson/Get-Well-Soon" },
  { label: "For Her", href: "/Shop/Shopbyperson/for-her" },
  { label: "For Him", href: "/Shop/Shopbyperson/for-him" },
  { label: "For Kids", href: "/Shop/Shopbyperson/for-kids" },
  { label: "Best Friend", href: "/Shop/Shopbyperson/best-friend" },
  { label: "For Parents", href: "/Shop/Shopbyperson/for-parents" },
  { label: "For Couples", href: "/Shop/Shopbyperson/for-couples" },
];

const CUSTOMER_CARE_LINKS = [
  { label: "About Us", href: "/About" },
  { label: "Terms & Conditions", href: "/Term&Conditions" },
  { label: "Shipping & Returns", href: "/Shipping&returns" },
  { label: "Contact Us", href: "/Contact-us" },

];

const DELIVERY_LOCATIONS = [
  "Gujranwala City",
  "People's Colony",
  "Rahwali Cantt",
  "DC Colony",
  "Master City",
  "Wapda Town",
  "Shalimar Town",
  "Citi Housing",
  "Garden Town",
  "Model Town",
  "Inner City",
  "DHA Gujranwala",
];

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#655044" }}
      className="w-full text-[#f5efe9]"
    >
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-14 lg:px-8">
        {/* 6-Column Layout on Desktop: Brand + Shop + Occasion + Person + Customer Care + Delivery Locations */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-8">
          {/* Column 1: Logo Slot, Tagline, Description & Instagram Only */}
          <div>
            {/* Logo Placeholder Slot — jab logo ready ho to niche wali line uncomment karein */}
            <Link href="/" className="inline-block">
              <div className="flex h-16 w-40 items-center justify-center rounded-xl border border-dashed border-[#f3d9a4]/50 bg-[#534137] px-3">
                <span
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  className="text-lg font-bold tracking-wide text-white"
                >
                  Gift Studio
                </span>
              </div>
              {/* <img src="/logo.png" alt="Gift Studio" className="h-16 w-auto object-contain" /> */}
            </Link>

            <p
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="mt-5 text-base italic leading-snug text-[#f3d9a4]"
            >
              Thoughtful gifts crafted for every special moment.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#ede3da]">
              Handpicked gift boxes, bouquets, and curated combos with same-day
              and night delivery across Gujranwala.
            </p>

            {/* Only Instagram Link */}
            <div className="mt-5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Gift Studio on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-[#f3d9a4]/50 bg-[#534137] px-3.5 py-2 text-xs font-medium text-[#fff9f3] transition hover:border-[#f3d9a4] hover:text-[#f3d9a4]"
              >
                <InstagramIcon />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h3
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="text-base font-bold tracking-wide text-[#f3d9a4]"
            >
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SHOP_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#f3d9a4]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Shop by Occasion */}
          <div>
            <h3
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="text-base font-bold tracking-wide text-[#f3d9a4]"
            >
              Shop by Occasion
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {OCCASION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#f3d9a4]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Shop by Person */}
          <div>
            <h3
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="text-base font-bold tracking-wide text-[#f3d9a4]"
            >
              Shop by Person
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PERSON_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#f3d9a4]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Customer Care */}
          <div>
            <h3
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              className="text-base font-bold tracking-wide text-[#f3d9a4]"
            >
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CUSTOMER_CARE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#f3d9a4]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 6: Delivery Locations (separate vertical column) */}
          <div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#f3d9a4]" />
              <h3
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="text-base font-bold tracking-wide text-[#f3d9a4]"
              >
                Delivery Locations
              </h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-[#f5efe9]">
              {DELIVERY_LOCATIONS.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-xs text-[#e8ddd3] sm:flex-row">
          <p>
            © 2026 Gift Studio. All rights reserved.
          </p>
        
        </div>
      </div>
    </footer>
  );
}