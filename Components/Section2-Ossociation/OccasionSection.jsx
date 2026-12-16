"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { OCCASIONS } from "./occasionData";

gsap.registerPlugin(useGSAP);

export default function OccasionSection() {
  const [isCardHovered, setIsCardHovered] = useState(false);

  const containerRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  const marqueeItems = [...OCCASIONS, ...OCCASIONS];

  // Darmiyan wale card ko smoothly bada (1.07) aur baaki ko chhota (0.94) karna
  const syncCenterScale = () => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;

    track.querySelectorAll(".occasion-card").forEach((card) => {
      const rect = card.getBoundingClientRect();
      const dist = Math.abs(rect.left + rect.width / 2 - center);
      const isCenter = dist < 190;

      gsap.to(card, {
        scale: isCenter ? 1.07 : 0.94,
        opacity: isCenter ? 1 : 0.78,
        duration: 0.25,
        ease: "power1.out",
        overwrite: "auto",
      });
    });
  };

  // Non-stop infinite GSAP marquee (kabhi ruk kar back jump nahi karta)
  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const halfWidth = track.scrollWidth / 2;
      gsap.set(track, { x: 0 });

      tweenRef.current = gsap.to(track, {
        x: -halfWidth,
        duration: 32,
        ease: "none",
        repeat: -1,
        onUpdate: syncCenterScale,
      });
    },
    { scope: containerRef }
  );

  // Sirf card par mouse aaye to marquee pause, bahar aate hi resume
  useEffect(() => {
    if (!tweenRef.current) return;

    gsap.to(tweenRef.current, {
      timeScale: isCardHovered ? 0 : 1,
      duration: 0.35,
      ease: "power2.out",
    });
  }, [isCardHovered]);

  // Left / Right arrow se seamless step
  const handleShift = (dir) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector(".occasion-card");
    const step = (card ? card.offsetWidth : 310) + 24;
    const halfWidth = track.scrollWidth / 2;
    const currentX = Number(gsap.getProperty(track, "x")) || 0;
    let nextX = currentX - dir * step;

    if (nextX <= -halfWidth) {
      nextX += halfWidth;
      gsap.set(track, { x: currentX + halfWidth });
    } else if (nextX > 0) {
      nextX -= halfWidth;
      gsap.set(track, { x: currentX - halfWidth });
    }

    gsap.to(track, {
      x: nextX,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: syncCenterScale,
    });
  };

  return (
    <section
      ref={containerRef}
      className="w-full overflow-hidden bg-white px-6 py-10 text-[#11241a] md:py-17"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header: Bara "Shop by Occasion" + Thora Chota Subtext (Photo 2 Ki Tarah) */}
        <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
          <div className="mb-8">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[#11241a] md:text-3xl">
              Shop by Occasion
            </h2>
            <p className="mt-2.5 text-sm font-normal text-stone-500 md:text-base">
              Find Gift for your loveones
            </p>
          </div>

          
        </div>

        {/* Carousel + Floating Arrows */}
        <div className="relative flex items-center py-6">
          <button
            type="button"
            onClick={() => handleShift(-1)}
            aria-label="Previous occasion"
            className="absolute left-2 z-30 cursor-pointer p-2 text-[#11241a]/75 transition hover:-translate-x-0.5 hover:text-[#11241a] md:left-3"
          >
            <ChevronLeft className="h-7 w-7" strokeWidth={1.75} />
          </button>

          <div ref={viewportRef} className="w-full overflow-hidden py-6">
            <div ref={trackRef} className="flex w-max items-center gap-6">
              {marqueeItems.map((item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  href={item.href}
                  onMouseEnter={() => setIsCardHovered(true)}
                  onMouseLeave={() => setIsCardHovered(false)}
                  className="occasion-card group relative block h-[400px] w-[260px] shrink-0 overflow-hidden rounded-[26px] bg-stone-200 shadow-md sm:w-[290px] md:h-[470px] md:w-[310px]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="font-serif text-2xl font-normal tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleShift(1)}
            aria-label="Next occasion"
            className="absolute right-2 z-30 cursor-pointer p-2 text-[#11241a]/75 transition hover:translate-x-0.5 hover:text-[#11241a] md:right-3"
          >
            <ChevronRight className="h-7 w-7" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}