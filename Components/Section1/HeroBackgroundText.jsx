import { PartyPopper, Smile, Cake, Heart, Gift, Sparkles } from "lucide-react";

export default function HeroBackgroundText({ word }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Bich mein light, sides se thora tez Warm Beige / Sand (#E9E2D7) */}
      <div
        style={{
          background:
            "radial-gradient(ellipse at 50% 52%, rgba(246, 242, 236, 0.78) 0%, rgba(233, 226, 215, 0.35) 48%, rgba(196, 183, 163, 0.65) 100%)",
        }}
        className="absolute inset-0"
      />

      {/* Top & Side Ambient Icons (Background Word Ki Tarah Soft & Large) */}
      <PartyPopper
        style={{ color: "rgba(103, 79, 69, 0.15)" }}
        className="hero-bg-text absolute left-[5%] top-[11%] h-20 w-20 -rotate-12 md:h-24 md:w-24"
      />
      <Smile
        style={{ color: "rgba(103, 79, 69, 0.14)" }}
        className="hero-bg-text absolute left-[24%] top-[8%] h-16 w-16 rotate-6 md:h-20 md:w-20"
      />
      <Cake
        style={{ color: "rgba(103, 79, 69, 0.14)" }}
        className="hero-bg-text absolute right-[24%] top-[9%] h-16 w-16 rotate-12 md:h-20 md:w-20"
      />
      <Heart
        style={{ color: "rgba(103, 79, 69, 0.16)" }}
        className="hero-bg-text absolute right-[5%] top-[14%] h-20 w-20 rotate-12 md:h-24 md:w-24"
      />
      <Smile
        style={{ color: "rgba(103, 79, 69, 0.13)" }}
        className="hero-bg-text absolute left-[3%] top-[46%] h-16 w-16 -rotate-6 md:h-20 md:w-20"
      />
      <PartyPopper
        style={{ color: "rgba(103, 79, 69, 0.13)" }}
        className="hero-bg-text absolute right-[13%] top-[44%] h-16 w-16 rotate-12 md:h-20 md:w-20"
      />

      {/* Bottom Clearer Ambient Icons (Photo 2 Ki Tarah Zyada Show Hote Hue) */}
      <Gift
        style={{ color: "rgba(103, 79, 69, 0.24)" }}
        className="hero-bg-text absolute bottom-[9%] left-[8%] h-16 w-16 rotate-6 md:h-20 md:w-20"
      />
      <Cake
        style={{ color: "rgba(103, 79, 69, 0.22)" }}
        className="hero-bg-text absolute bottom-[10%] left-[27%] h-14 w-14 -rotate-6 md:h-16 md:w-16"
      />
      <Heart
        style={{ color: "rgba(103, 79, 69, 0.22)" }}
        className="hero-bg-text absolute bottom-[10%] right-[25%] h-14 w-14 rotate-6 md:h-16 md:w-16"
      />
      <Sparkles
        style={{ color: "rgba(103, 79, 69, 0.25)" }}
        className="hero-bg-text absolute bottom-[8%] right-[7%] h-16 w-16 -rotate-12 md:h-20 md:w-20"
      />

      {/* Bara Background Name */}
      <div className="flex h-full w-full items-start justify-center pt-14 md:pt-20">
        <span
          style={{ color: "rgba(103, 79, 69, 0.14)" }}
          className="hero-bg-text mt-4 whitespace-nowrap font-serif text-[15vw] font-bold uppercase leading-none tracking-wider md:mt-6"
        >
          {word}
        </span>
      </div>
    </div>
  );
}