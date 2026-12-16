"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Cake,
  Gem,
  Moon,
  Heart,
  Sparkles,
  GraduationCap,
  Baby,
  Home,
  HandHeart,
  Flower2,
} from "lucide-react";
import { useCart } from "@/Components/Resources/CartContext";
import CartDrawer from "@/Components/Resources/CartDrawer";
import { ALL_PRODUCTS } from "@/Components/Resources/ProductsContext";
// Agar OCCASIONS kisi alag file mein hai to wahan se import kar lein, warna yahan bhi use ho sakta hai:
export const OCCASIONS = [
  { id: "birthday", title: "Birthday", image: "/o-photo5.jpeg", href: "/Shop/Shopbyoccasion/birthday" },
  { id: "wedding", title: "Wedding", image: "/o-photo9.jpeg", href: "/Shop/Shopbyoccasion/wedding" },
  { id: "eid", title: "Eid", image: "/o-photo2.jpeg", href: "/Shop/Shopbyoccasion/Eid" },
  { id: "anniversary", title: "Anniversary", image: "/o-photo3.jpeg", href: "/Shop/Shopbyoccasion/Anniversary" },
  { id: "nikkah", title: "Nikkah", image: "/o-photo10.jpeg", href: "/Shop/Shopbyoccasion/Nikkah" },
  { id: "graduation", title: "Graduation", image: "/o-photo6.jpeg", href: "/Shop/Shopbyoccasion/Graduation" },
  { id: "baby-shower", title: "Baby Shower", image: "/o-photo8.jpeg", href: "/Shop/Shopbyoccasion/Baby-Shower" },
  { id: "housewarming", title: "Housewarming", image: "/o-photo4.jpeg", href: "/Shop/Shopbyoccasion/Housewarming" },
  { id: "thank-you", title: "Thank You", image: "/o-photo7.jpeg", href: "/Shop/Shopbyoccasion/Thank-You" },
  { id: "mothers-day", title: "Mother's Day", image: "/o-photo1.jpeg", href: "/Shop/Shopbyoccasion/mothers-day" },
];

const OCCASION_ICONS = {
  birthday: Cake,
  wedding: Gem,
  eid: Moon,
  anniversary: Heart,
  nikkah: Sparkles,
  graduation: GraduationCap,
  "baby-shower": Baby,
  housewarming: Home,
  "thank-you": HandHeart,
  "mothers-day": Flower2,
};

const INSTAGRAM_URL = "https://instagram.com/your_page_handle";

const LEFT_NAV_LINKS = [
  { label: "Home", href: "/", extraSpace: true },
  { label: "Shop", href: "/Shop", extraSpace: false },
  { label: "Gift Box", href: "/Shop?category=gift-boxes", extraSpace: false },
  { label: "Bouquets", href: "/Shop?category=chocolate-bouquets", extraSpace: false },
];

const RIGHT_NAV_LINKS_AFTER_OCCASION = [
  { label: "Gift Combo", href: "/Shop?category=gift-combos" },
  { label: "Discount Offer", href: "/Shop?filter=offers" },
  { label: "Custom", href: "/custom-box" },
];

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="igNavbarGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        ry="5"
        fill="none"
        stroke="url(#igNavbarGrad)"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="url(#igNavbarGrad)"
        strokeWidth="2"
      />
      <circle cx="17.5" cy="6.5" r="1.25" fill="url(#igNavbarGrad)" />
    </svg>
  );
}

export default function Navbar() {
  const router = useRouter();
  const { totalCount, openCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [occasionOpen, setOccasionOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOccasionOpen, setMobileOccasionOpen] = useState(false);
  const [cartActive, setCartActive] = useState(false);
  const [cartHovered, setCartHovered] = useState(false);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = trimmedQuery
    ? ALL_PRODUCTS.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmedQuery) ||
          item.category.toLowerCase().includes(trimmedQuery) ||
          item.occasions?.some((occ) => occ.toLowerCase().includes(trimmedQuery))
      )
    : [];

  function handleSelectProduct(product) {
    setShowDropdown(false);
    setSearchQuery("");
    router.push(`/Shop/${product.slug}`);
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setShowDropdown(false);
    if (!trimmed) {
      router.push("/Shop");
      return;
    }
    router.push(`/Shop?search=${encodeURIComponent(trimmed)}`);
  }

  function handleCartClick(e) {
    e.preventDefault();
    e.stopPropagation();
    setCartActive(true);
    if (typeof openCart === "function") {
      openCart();
    }
    setTimeout(() => {
      setCartActive(false);
    }, 700);
  }

  const cartToneColor = cartActive || cartHovered ? "#E9E2D7" : "#111111";

  return (
    <>
      <header
        style={{ backgroundColor: "rgba(247, 244, 238, 0.92)" }}
        className="relative z-40 w-full border-b border-[#e6dfd3]/80 text-[#24161c] backdrop-blur-xs"
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          {/* Top Row: Instagram + Search + Cart */}
          <div className="flex items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full p-2 text-[#24161c] transition hover:text-[#674F45] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/25 bg-white/85 transition hover:border-black/45"
            >
              <InstagramIcon />
            </a>

            <div className="relative flex-1">
              <form
                onSubmit={handleSearchSubmit}
                className="flex w-full items-center rounded-full border border-black/25 bg-white/90 px-4 py-2 focus-within:border-black/45"
              >
                <Search className="h-4 w-4 shrink-0 text-stone-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setShowDropdown(true)}
                  onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  placeholder="Search gifts, bouquets, boxes..."
                  className="w-full bg-transparent px-3 py-1 text-sm text-[#24161c] placeholder:text-stone-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setSearchQuery("");
                      setShowDropdown(false);
                    }}
                    aria-label="Clear search"
                    className="cursor-pointer text-xs font-medium text-stone-400 hover:text-[#24161c]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </form>

              {showDropdown && trimmedQuery.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#e6dfd3] bg-white shadow-lg">
                  {filteredProducts.length > 0 ? (
                    <ul className="max-h-72 divide-y divide-stone-100 overflow-y-auto">
                      {filteredProducts.map((product) => (
                        <li key={product.id}>
                          <Link
                            href={`/Shop/${product.slug}`}
                            onMouseDown={() => handleSelectProduct(product)}
                            className="flex items-center justify-between px-4 py-3 text-sm transition hover:bg-[#faf6f2]"
                          >
                            <div>
                              <p className="font-semibold text-[#24161c]">
                                {product.title}
                              </p>
                              <p className="text-xs text-stone-500">
                                {product.category.replace("-", " ")}
                              </p>
                            </div>
                            <span className="text-xs font-bold text-[#674F45]">
                              Rs. {product.price}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-4 text-center text-sm text-stone-500">
                      &ldquo;{searchQuery}&rdquo; no product found.
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleCartClick}
              onMouseEnter={() => setCartHovered(true)}
              onMouseLeave={() => setCartHovered(false)}
              aria-label="Open cart"
              className="relative inline-flex shrink-0 cursor-pointer items-center justify-center bg-transparent p-2 transition focus:outline-none"
            >
              <ShoppingBag
                className="h-6 w-6 transition-colors duration-150"
                style={{ color: cartToneColor }}
              />
              {totalCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e85d96] px-1 text-[10px] font-bold leading-none text-white">
                  {totalCount}
                </span>
              )}
            </button>
          </div>

          {/* Bottom Desktop Navigation Row */}
          <nav
            aria-label="Main navigation"
            className="mt-5 hidden items-center justify-between gap-8 lg:flex"
          >
            {/* Left Links */}
            <div className="flex items-center gap-9">
              {LEFT_NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[15px] font-semibold tracking-[0.06em] text-[#24161c] transition hover:text-[#674F45] ${
                    item.extraSpace ? "mr-6" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Center Logo */}
            <Link href="/" className="shrink-0 px-4">
              <div className="flex h-9 items-center justify-center rounded-lg border border-dashed border-[#d8cfc0] bg-white/50 px-4">
                <span
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  className="text-lg font-bold tracking-[0.03em] text-[#24161c]"
                >
                  Gift Studio
                </span>
              </div>
            </Link>

            {/* Right Links + Gift Occasion Dropdown */}
            <div className="flex items-center gap-9">
              {/* Gift Occasion Dropdown Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setOccasionOpen(true)}
                onMouseLeave={() => setOccasionOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setOccasionOpen((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-[15px] font-semibold tracking-[0.06em] text-[#24161c] transition hover:text-[#674F45]"
                >
                  <span>Gift Occasion</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      occasionOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Photo 2 Style Dropdown Panel */}
                {occasionOpen && (
                  <div className="absolute left-0 top-full z-50 w-64 pt-2">
                    <div className="rounded-2xl border border-stone-200/90 bg-white px-5 py-4 shadow-xl">
                      {/* Header matching Photo 2 */}
                      <p
                        style={{
                          fontFamily: "var(--font-playfair), Georgia, serif",
                        }}
                        className="border-b border-stone-200/80 pb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#591532]"
                      >
                        OCCASIONS
                      </p>

                      {/* Vertical List with Rose/Pink Outline Icons */}
                      <ul className="mt-3 space-y-2.5">
                        {OCCASIONS.map((occ) => {
                          const IconComp = OCCASION_ICONS[occ.id] || Sparkles;
                          return (
                            <li key={occ.id}>
                              <Link
                                href={occ.href}
                                onClick={() => setOccasionOpen(false)}
                                className="group flex items-center gap-3 rounded-lg px-1.5 py-1 text-[15px] font-medium text-[#2b2427] transition hover:bg-[#faf6f2] hover:text-[#591532]"
                              >
                                <IconComp
                                  strokeWidth={1.75}
                                  className="h-4 w-4 shrink-0 text-[#e83e6c] transition-transform duration-150 group-hover:scale-110"
                                />
                                <span>{occ.title}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {RIGHT_NAV_LINKS_AFTER_OCCASION.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[15px] font-semibold tracking-[0.06em] text-[#24161c] transition hover:text-[#674F45]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Mobile Drawer Navigation */}
          {mobileMenuOpen && (
            <div className="mt-4 border-t border-[#e6dfd3] pt-3.5 lg:hidden">
              <div className="flex flex-col space-y-3">
                {LEFT_NAV_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 text-[15px] font-semibold tracking-[0.06em] text-[#24161c] transition hover:text-[#674F45]"
                  >
                    {item.label}
                  </Link>
                ))}

                {/* Mobile Occasions Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileOccasionOpen((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between py-1 text-[15px] font-semibold tracking-[0.06em] text-[#24161c]"
                  >
                    <span>Gift Occasion</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileOccasionOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileOccasionOpen && (
                    <div className="mt-2 rounded-xl border border-stone-200 bg-white px-4 py-3">
                      <p className="border-b border-stone-100 pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#591532]">
                        OCCASIONS
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {OCCASIONS.map((occ) => {
                          const IconComp = OCCASION_ICONS[occ.id] || Sparkles;
                          return (
                            <li key={occ.id}>
                              <Link
                                href={occ.href}
                                onClick={() => {
                                  setMobileOccasionOpen(false);
                                  setMobileMenuOpen(false);
                                }}
                                className="flex items-center gap-2.5 py-0.5 text-sm font-medium text-[#2b2427]"
                              >
                                <IconComp
                                  strokeWidth={1.75}
                                  className="h-4 w-4 shrink-0 text-[#e83e6c]"
                                />
                                <span>{occ.title}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>

                {RIGHT_NAV_LINKS_AFTER_OCCASION.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1 text-[15px] font-semibold tracking-[0.06em] text-[#24161c] transition hover:text-[#674F45]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      <CartDrawer />
    </>
  );
}
