"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HeroBackgroundText from "./HeroBackgroundText";
import HeroArtwork from "./HeroArtwork";
import HeroSelector from "./HeroSelector";

gsap.registerPlugin(useGSAP);

export default function HeroShowcase({ gifts }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);

  const currentGift = gifts[activeIndex];

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % gifts.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [isPaused, gifts.length]);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-bg-text",
        { y: -25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        0
      );

      tl.fromTo(
        ".hero-artwork",
        { scale: 0.92, y: 25, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.65, ease: "back.out(1.4)" },
        0.05
      );

      tl.fromTo(
        ".hero-copy",
        { x: -25, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
        0.1
      );
    },
    { scope: containerRef, dependencies: [activeIndex] }
  );

  return (
    <section
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{ backgroundColor: "#E9E2D7" }}
      className="relative flex min-h-[88vh] w-full items-center overflow-hidden px-6 pb-14 pt-28 text-[#1F1A17] md:pt-32"
    >
      <HeroBackgroundText word={currentGift.bgWord} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="mt-10 space-y-4 md:col-span-4 md:mt-20">
          <p className="hero-copy text-sm font-semibold uppercase tracking-[0.2em] text-[#1F1A17]/75">
            Thoughtful Tokens
          </p>
          <h1 className="hero-copy font-serif text-4xl font-semibold leading-tight text-[#1F1A17] md:text-5xl">
            {currentGift.heading}
          </h1>
          <p className="hero-copy text-sm text-[#1F1A17]/80 md:text-base">
            {currentGift.subtext}
          </p>
          <div className="hero-copy pt-2">
            <Link
              href={currentGift.ctaLink}
              className="inline-block rounded-full border border-[#1F1A17]/40 px-7 py-3 text-sm font-semibold text-[#1F1A17] transition hover:border-[#1F1A17] hover:bg-[#1F1A17] hover:text-[#E9E2D7]"
            >
              Shop Now
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:col-span-6">
          <HeroArtwork src={currentGift.image} alt={currentGift.heading} />
        </div>

        <div className="flex justify-center md:col-span-2 md:justify-end">
          <HeroSelector
            items={gifts}
            activeIndex={activeIndex}
            onSelect={(idx) => setActiveIndex(idx)}
          />
        </div>
      </div>
    </section>
  );
}