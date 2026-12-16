import Link from "next/link";
import { SHOP_BY_PERSON } from "./personData";

export default function ShopByPersonSection() {
  return (
    <section className="w-full bg-white px-6 py-10 text-[#11241a] md:py-25">
      <div className="mx-auto max-w-7xl">
        {/* Left-Aligned Header Matching Shop by Occasion Style */}
        <div className="mb-10 text-left">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#11241a] md:text-4xl">
            Shop by Person
          </h2>
          
        </div>

        {/* 8 Circular Emoji Items + Bottom Labels */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-8 lg:gap-5">
          {SHOP_BY_PERSON.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col items-center text-center"
            >
              {/* Gol Circle + Emoji */}
              <div
                className={`flex h-28 w-28 items-center justify-center rounded-full border border-stone-200/80 shadow-xs transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:shadow-md sm:h-32 sm:w-32 lg:h-28 lg:w-28 xl:h-32 xl:w-32 ${item.bgClass}`}
              >
                <span
                  className="text-4xl transition-transform duration-300 group-hover:scale-110 sm:text-5xl lg:text-4xl xl:text-5xl"
                  role="img"
                  aria-label={item.title}
                >
                  {item.emoji}
                </span>
              </div>

              {/* Circle ke neeche label */}
              <span className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-800 transition-colors duration-300 group-hover:text-amber-900 sm:text-xs">
                {item.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}