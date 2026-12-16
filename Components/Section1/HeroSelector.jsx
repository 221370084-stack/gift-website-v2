import Image from "next/image";

export default function HeroSelector({ items, activeIndex, onSelect }) {
  return (
    <div className="relative z-20 flex flex-row flex-wrap justify-center gap-2.5 md:flex-col md:flex-nowrap md:gap-2.5">
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(idx)}
            className={`flex cursor-pointer flex-col items-center rounded-xl border p-1.5 transition-all duration-300 ${
              isActive
                ? "scale-105 border-[#1F1A17] bg-white/75 shadow-md"
                : "border-[#1F1A17]/20 bg-white/40 opacity-75 hover:opacity-100"
            }`}
          >
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg bg-[#E9E2D7]/70 p-1">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.label}
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-[10px] font-semibold text-[#1F1A17]/65">
                  Box
                </span>
              )}
            </div>
            <span className="mt-1 text-[11px] font-semibold text-[#1F1A17]">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}