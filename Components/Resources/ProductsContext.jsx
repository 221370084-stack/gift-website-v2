"use client";

import { createContext, useContext, useState } from "react";

export const ALL_PRODUCTS = [
  // ================= 5 GIFT BOXES =================
  {
    id: "velvet-keepsake-box",
    slug: "velvet-keepsake-box",
    title: "Velvet Keepsake Box",
    price: "6,500",
    category: "gift-boxes",
    occasions: ["wedding", "anniversary", "eid", "nikkah"],
    persons: ["for-her", "for-couples", "sorry"],
    image: "/products-photos/p-1.jpeg",
    description:
      "Rich velvet gift box packed with sweet treats, soft floral touches, and a personal message card.",
    setIncludes: [
      "Velvet keepsake box",
      "Assorted sweet treats",
      "Handwritten message card",
    ],
    highlights: [
      "Custom ribbon & card message",
      "Neat keepsake box finish",
      "Popular for anniversaries & weddings",
    ],
    options: ["Soft Pink Box", "Ivory Box", "Burgundy Box"],
  },
  {
    id: "warm-hug-hamper-box",
    slug: "warm-hug-hamper-box",
    title: "Warm Hug Hamper Box",
    price: "5,800",
    category: "gift-boxes",
    occasions: ["graduation", "birthday", "housewarming", "thank-you"],
    persons: ["get-well-soon", "best-friend", "for-parents"],
    image: "/products-photos/p-2.jpeg",
    description:
      "Cozy hamper box designed for warm wishes, graduations, and thoughtful everyday care.",
    setIncludes: [
      "Structured hamper box",
      "Comfort treats & small keepsake",
      "Warm wishes note card",
    ],
    highlights: [
      "Great milestone & birthday choice",
      "Ready-to-gift wrap",
      "Balanced budget-friendly box",
    ],
    options: ["Warm Beige", "Sage Green"],
  },
  {
    id: "golden-hour-gift-box",
    slug: "golden-hour-gift-box",
    title: "Golden Hour Gift Box",
    price: "7,900",
    category: "gift-boxes",
    occasions: ["anniversary", "wedding", "nikkah", "mothers-day"],
    persons: ["for-couples", "for-her", "for-him"],
    image: "/products-photos/p-3.jpeg",
    description:
      "Warm golden-accented box curated for romantic evenings and special celebrations.",
    setIncludes: [
      "Golden-accented gift box",
      "Gourmet sweets & keepsake accents",
      "Celebration card",
    ],
    highlights: [
      "Elegant golden ribbon styling",
      "Ideal for couples & anniversaries",
      "Carefully packed for safe delivery",
    ],
    options: ["Champagne Gold", "Cream & Gold"],
  },
  {
    id: "heartfelt-bliss-box",
    slug: "heartfelt-bliss-box",
    title: "Heartfelt Bliss Box",
    price: "8,400",
    category: "gift-boxes",
    occasions: ["baby-shower", "birthday", "eid", "mothers-day"],
    persons: ["for-kids", "for-her", "get-well-soon", "sorry"],
    image: "/products-photos/p-4.jpeg",
    description:
      "Cheerful gift box filled with joyful treats and soft keepsake details.",
    setIncludes: [
      "Keepsake gift box",
      "Sweet delights & keepsake charm",
      "Personal note card",
    ],
    highlights: [
      "Versatile for Eid, baby shower & birthdays",
      "Soft pastel aesthetic",
      "Custom message support",
    ],
    options: ["Blush Pastel", "Soft Cream"],
  },
  {
    id: "midnight-elegance-box",
    slug: "midnight-elegance-box",
    title: "Midnight Elegance Box",
    price: "9,200",
    category: "gift-boxes",
    occasions: ["wedding", "anniversary", "housewarming", "thank-you"],
    persons: ["for-him", "for-couples", "for-parents"],
    image: "/products-photos/p-5.jpeg",
    description:
      "Sophisticated dark-toned gift box crafted for grand celebrations and evening surprises.",
    setIncludes: [
      "Signature rigid gift box",
      "Curated treats & keepsake piece",
      "Luxury card",
    ],
    highlights: [
      "Bold & refined presentation",
      "Great for night/surprise orders",
      "Premium finishing touches",
    ],
    options: ["Midnight Charcoal", "Deep Plum"],
  },

  // ================= 5 MONEY BOUQUETS =================
  {
    id: "golden-note-bouquet",
    slug: "golden-note-bouquet",
    title: "Golden Note Bouquet",
    price: "15,000",
    category: "money-bouquets",
    occasions: ["graduation", "birthday", "thank-you"],
    persons: ["for-him", "best-friend", "for-her"],
    image: "/products-photos/p-6.jpeg",
    description:
      "Neat currency bouquet styled with delicate accents for graduations and birthdays.",
    setIncludes: [
      "Arranged currency bouquet wrap",
      "Floral/ribbon accents",
      "Congratulatory card",
    ],
    highlights: [
      "Top trending graduation gift",
      "Crisp, structured folding",
      "Customizable card note",
    ],
    options: ["Pink & Gold Wrap", "White & Gold Wrap"],
  },
  {
    id: "grand-bloom-cash-bouquet",
    slug: "grand-bloom-cash-bouquet",
    title: "Grand Bloom Cash Bouquet",
    price: "25,000",
    category: "money-bouquets",
    occasions: ["wedding", "eid", "nikkah"],
    persons: ["for-couples", "for-parents", "for-her"],
    image: "/products-photos/p-7.jpeg",
    description:
      "Full-size money and floral bouquet made for weddings and festive blessings.",
    setIncludes: [
      "Grand multi-layer bouquet wrap",
      "Accent blooms & satin ribbon",
      "Blessings card",
    ],
    highlights: [
      "Statement piece for weddings, Nikkah & Eid",
      "Rich layered volume",
      "Handled with extra care",
    ],
    options: ["Rose Pink Wrap", "Classic Cream Wrap"],
  },
  {
    id: "velvet-wish-money-bouquet",
    slug: "velvet-wish-money-bouquet",
    title: "Velvet Wish Money Bouquet",
    price: "18,500",
    category: "money-bouquets",
    occasions: ["anniversary", "graduation", "mothers-day"],
    persons: ["for-her", "for-him", "for-couples"],
    image: "/products-photos/p-8.jpeg",
    description:
      "Soft velvet-wrapped currency arrangement for heartfelt wishes and milestones.",
    setIncludes: [
      "Velvet paper bouquet wrap",
      "Accent ribbon & greenery",
      "Personal note card",
    ],
    highlights: [
      "Smooth velvet texture",
      "Great for anniversaries & milestones",
      "Clean photo-ready presentation",
    ],
    options: ["Velvet Rose", "Velvet Mocha"],
  },
  {
    id: "royal-milestone-bouquet",
    slug: "royal-milestone-bouquet",
    title: "Royal Milestone Bouquet",
    price: "30,000",
    category: "money-bouquets",
    occasions: ["wedding", "baby-shower", "nikkah", "housewarming"],
    persons: ["for-parents", "for-couples", "for-kids"],
    image: "/products-photos/p-9.jpeg",
    description:
      "Lavish currency bouquet crafted for weddings, new baby blessings, and major milestones.",
    setIncludes: [
      "Royal oversized bouquet wrap",
      "Accent blooms & silk bow",
      "Milestone wishes card",
    ],
    highlights: [
      "High-impact celebratory bouquet",
      "Ideal for family & wedding gifting",
      "Custom note included",
    ],
    options: ["Royal Blush", "Ivory Pearl"],
  },
  {
    id: "festive-spark-money-bouquet",
    slug: "festive-spark-money-bouquet",
    title: "Festive Spark Money Bouquet",
    price: "16,800",
    category: "money-bouquets",
    occasions: ["eid", "birthday"],
    persons: ["best-friend", "for-him", "for-kids"],
    image: "/products-photos/p-10.jpeg",
    description:
      "Bright, festive currency bouquet made to bring extra cheer on Eid and birthdays.",
    setIncludes: [
      "Festive bouquet wrap",
      "Ribbon & decorative accents",
      "Festive greeting card",
    ],
    highlights: [
      "Vibrant celebratory look",
      "Popular for Eid & birthdays",
      "Ready to hand over",
    ],
    options: ["Festive Pink", "Emerald & Gold"],
  },

  // ================= 5 GIFT COMBOS =================
  {
    id: "royal-indulgence-combo",
    slug: "royal-indulgence-combo",
    title: "Royal Indulgence Combo",
    price: "14,500",
    category: "gift-combos",
    occasions: ["wedding", "anniversary", "nikkah"],
    persons: ["for-couples", "for-her", "for-parents"],
    image: "/products-photos/p-11.jpeg",
    description:
      "Combined gifting set bringing together a curated gift box and floral/treat pairing.",
    setIncludes: [
      "Curated gift box",
      "Paired treat/bouquet accent",
      "Personalised card",
    ],
    highlights: [
      "Complete two-part gift combo",
      "Best value for big occasions",
      "Coordinated theme & ribbon",
    ],
    options: ["Classic Rose Combo", "Gold Luxe Combo"],
  },
  {
    id: "sweet-celebration-combo",
    slug: "sweet-celebration-combo",
    title: "Sweet Celebration Combo",
    price: "11,200",
    category: "gift-combos",
    occasions: ["birthday", "graduation", "thank-you"],
    persons: ["best-friend", "for-her", "for-kids"],
    image: "/products-photos/p-12.jpeg",
    description:
      "Cheerful combo pairing sweet treats with a festive gift arrangement for milestones.",
    setIncludes: [
      "Sweet treats box",
      "Celebratory bouquet/accent",
      "Milestone card",
    ],
    highlights: [
      "Great for birthdays & graduations",
      "Sweet & celebratory mix",
      "Gift-ready finish",
    ],
    options: ["Pink Celebration", "Warm Caramel"],
  },
  {
    id: "velvet-treat-duo",
    slug: "velvet-treat-duo",
    title: "Velvet Treat Duo",
    price: "10,800",
    category: "gift-combos",
    occasions: ["eid", "birthday", "housewarming"],
    persons: ["for-him", "for-parents", "get-well-soon"],
    image: "/products-photos/p-13.jpeg",
    description:
      "Thoughtful duo combining a rich treat box and matching gift touch.",
    setIncludes: [
      "Duo treat box",
      "Matching gift accent",
      "Note card",
    ],
    highlights: [
      "Compact yet complete combo",
      "Suitable for Eid & birthdays",
      "Clean, modern styling",
    ],
    options: ["Rose Velvet", "Cream Velvet"],
  },
  {
    id: "grand-festive-combo",
    slug: "grand-festive-combo",
    title: "Grand Festive Combo",
    price: "18,900",
    category: "gift-combos",
    occasions: ["wedding", "eid", "housewarming", "mothers-day"],
    persons: ["for-parents", "for-couples"],
    image: "/products-photos/p-14.jpeg",
    description:
      "Generous combined gift set crafted for weddings, Eid visits, and family celebrations.",
    setIncludes: [
      "Grand gift box",
      "Paired festive arrangement",
      "Greeting card",
    ],
    highlights: [
      "Abundant festive presentation",
      "Ideal for wedding & Eid gifting",
      "Coordinated wrapping",
    ],
    options: ["Festive Blush", "Royal Cream"],
  },
  {
    id: "keepsake-bloom-combo",
    slug: "keepsake-bloom-combo",
    title: "Keepsake & Bloom Combo",
    price: "12,600",
    category: "gift-combos",
    occasions: ["anniversary", "baby-shower", "mothers-day", "thank-you"],
    persons: ["for-her", "get-well-soon", "sorry"],
    image: "/products-photos/p-6.jpeg",
    description:
      "Harmonious combo pairing a keepsake box with fresh floral/gift accents.",
    setIncludes: [
      "Keepsake gift box",
      "Floral accent piece",
      "Personal card",
    ],
    highlights: [
      "Soft, memorable pairing",
      "Great for anniversaries & baby showers",
      "Thoughtful presentation",
    ],
    options: ["Pastel Blush", "Soft Ivory"],
  },

  // ================= 5 CHOCOLATE BOUQUETS =================
  {
    id: "ferrero-blush-bouquet",
    slug: "ferrero-blush-bouquet",
    title: "Ferrero Blush Bouquet",
    price: "6,200",
    category: "chocolate-bouquets",
    occasions: ["anniversary", "birthday", "mothers-day", "thank-you"],
    persons: ["for-her", "sorry", "for-couples"],
    image: "/products-photos/p-3.jpeg",
    description:
      "Chocolate bouquet styled with Ferrero Rocher and soft blush wrapping.",
    setIncludes: [
      "Ferrero Rocher chocolate arrangement",
      "Blush bouquet wrap & ribbon",
      "Personal note card",
    ],
    highlights: [
      "Sweet chocolate bouquet favorite",
      "Eye-catching flower-style shape",
      "Great for birthdays & anniversaries",
    ],
    options: ["12-Pc Bouquet", "24-Pc Bouquet"],
  },
  {
    id: "kitkat-crunch-bouquet",
    slug: "kitkat-crunch-bouquet",
    title: "KitKat Crunch Bouquet",
    price: "4,900",
    category: "chocolate-bouquets",
    occasions: ["graduation", "birthday", "baby-shower"],
    persons: ["for-kids", "best-friend", "for-him"],
    image: "/products-photos/p-7.jpeg",
    description:
      "Fun, crunchy KitKat chocolate bouquet ideal for friends, students, and birthdays.",
    setIncludes: [
      "KitKat chocolate bouquet",
      "Decorative wrap & bow",
      "Note card",
    ],
    highlights: [
      "Crowd-pleasing crunchy chocolate pick",
      "Budget-friendly gift option",
      "Fun celebratory look",
    ],
    options: ["Classic Red Wrap", "Pink Wrap"],
  },
  {
    id: "snickers-treat-bouquet",
    slug: "snickers-treat-bouquet",
    title: "Snickers Treat Bouquet",
    price: "5,300",
    category: "chocolate-bouquets",
    occasions: ["birthday", "eid", "thank-you"],
    persons: ["for-him", "best-friend", "for-kids"],
    image: "/products-photos/p-8.jpeg",
    description:
      "Hearty Snickers chocolate bouquet wrapped for sweet cravings and celebrations.",
    setIncludes: [
      "Snickers chocolate arrangement",
      "Bouquet wrap & ribbon",
      "Greeting card",
    ],
    highlights: [
      "Rich chocolate & nut treat",
      "Great for birthdays & Eid",
      "Neat, sturdy bouquet hold",
    ],
    options: ["Standard Bouquet", "Large Bouquet"],
  },
  {
    id: "assorted-choco-rose-bouquet",
    slug: "assorted-choco-rose-bouquet",
    title: "Assorted Choco & Rose Bouquet",
    price: "7,100",
    category: "chocolate-bouquets",
    occasions: ["wedding", "anniversary", "nikkah", "mothers-day"],
    persons: ["sorry", "for-her", "get-well-soon", "for-couples"],
    image: "/products-photos/p-9.jpeg",
    description:
      "Mix chocolate bouquet with assorted chocolates and romantic floral touches.",
    setIncludes: [
      "Assorted chocolates bouquet",
      "Rose & ribbon accents",
      "Love/wishes card",
    ],
    highlights: [
      "Variety of chocolates in one bouquet",
      "Romantic & festive styling",
      "Ready to gift",
    ],
    options: ["Romantic Pink", "Gold & Cream"],
  },
  {
    id: "sweet-craving-choco-bouquet",
    slug: "sweet-craving-choco-bouquet",
    title: "Sweet Craving Choco Bouquet",
    price: "6,600",
    category: "chocolate-bouquets",
    occasions: ["eid", "graduation", "baby-shower", "housewarming"],
    persons: ["best-friend", "for-kids", "get-well-soon"],
    image: "/products-photos/p-6.jpeg",
    description:
      "Delightful mixed chocolate bouquet crafted for festive joy and sweet celebrations.",
    setIncludes: [
      "Mixed chocolate bouquet",
      "Festive wrap & bow",
      "Card",
    ],
    highlights: [
      "Assorted sweet treats arranged neatly",
      "Great for Eid & graduation wins",
      "Freshly assembled to order",
    ],
    options: ["Medium Bouquet", "Grand Bouquet"],
  },
];

// Direct helper (Server Components jaise app/shop/[slug]/page.jsx ke liye)
export function getProductBySlug(slug) {
  return ALL_PRODUCTS.find((item) => item.slug === slug);
}

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products] = useState(ALL_PRODUCTS);

  function getByCategory(category) {
    return products.filter((item) => item.category === category);
  }

  function getByOccasion(occasion) {
    const slug = (occasion || "").toLowerCase();
    return products.filter((item) => item.occasions.includes(slug));
  }

  function getByPerson(person) {
    const slug = (person || "").toLowerCase();
    return products.filter((item) => item.persons?.includes(slug));
  }

  function getBySlug(slug) {
    return products.find((item) => item.slug === slug);
  }

  return (
    <ProductsContext.Provider
      value={{
        products,
        getByCategory,
        getByOccasion,
        getByPerson,
        getBySlug,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}
