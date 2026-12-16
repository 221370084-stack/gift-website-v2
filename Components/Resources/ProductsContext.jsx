"use client";

import { createContext, useContext, useState } from "react";
import { ALL_PRODUCTS, getProductBySlug } from "./productsData";

export { ALL_PRODUCTS, getProductBySlug };

function parseNumericPrice(rawPrice) {
  if (typeof rawPrice === "number") {
    return Number.isFinite(rawPrice) ? rawPrice : 0;
  }
  if (!rawPrice) return 0;
  const cleaned = String(rawPrice).replace(/[^0-9.]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products] = useState(ALL_PRODUCTS);

  function getByCategory(category) {
    const slug = (category || "").toLowerCase().trim();
    return products.filter((item) => item.category === slug);
  }

  function getByOccasion(occasion) {
    const slug = (occasion || "").toLowerCase().trim();
    return products.filter((item) => item.occasions?.includes(slug));
  }

  function getByPerson(person) {
    const slug = (person || "").toLowerCase().trim();
    return products.filter((item) => item.persons?.includes(slug));
  }

  function getByBudget(minPrice = 0, maxPrice = Infinity) {
    const min = Number.isFinite(Number(minPrice)) ? Number(minPrice) : 0;
    const max =
      maxPrice === Infinity || maxPrice === null || maxPrice === ""
        ? Infinity
        : Number(maxPrice);

    return products.filter((item) => {
      const price = parseNumericPrice(item.price);
      return price >= min && price <= max;
    });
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
        getByBudget,
        getBySlug,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductsProvider");
  }
  return context;
}
