import Link from "next/link";
import {
  Gift,
  Sparkles,
  Heart,
  Cake,
  PartyPopper,
  Star,
  Smile,
  Award,
  ArrowRight,
} from "lucide-react";
import { CUSTOM_BOX_STEPS } from "./customBoxStepsData";
import CustomBoxStepCard from "./CustomBoxStepCard";

const BG_ICONS = [
  // Top row icons
  { Icon: Gift, className: "top-5 left-[4%] h-6 w-6 -rotate-12" },
  { Icon: Cake, className: "top-8 left-[14%] h-5 w-5 rotate-6" },
  { Icon: Sparkles, className: "top-6 left-[24%] h-6 w-6 rotate-12" },
  { Icon: PartyPopper, className: "top-9 left-[34%] h-6 w-6 -rotate-6" },
  { Icon: Star, className: "top-5 left-[44%] h-5 w-5 rotate-12" },
  { Icon: Heart, className: "top-7 right-[43%] h-5 w-5 -rotate-6" },
  { Icon: Sparkles, className: "top-8 right-[32%] h-6 w-6 rotate-12" },
  { Icon: Gift, className: "top-5 right-[22%] h-6 w-6 -rotate-12" },
  { Icon: Smile, className: "top-9 right-[12%] h-5 w-5 rotate-6" },
  { Icon: Cake, className: "top-6 right-[4%] h-6 w-6 -rotate-6" },

  // Left & right side scatter icons
  { Icon: Heart, className: "top-28 left-[3%] h-5 w-5 rotate-6" },
  { Icon: Star, className: "top-36 left-[11%] h-5 w-5 -rotate-12" },
  { Icon: Gift, className: "top-52 left-[5%] h-6 w-6 rotate-12" },
  { Icon: Sparkles, className: "top-64 left-[12%] h-5 w-5 -rotate-6" },
  { Icon: Award, className: "top-80 left-[4%] h-5 w-5 rotate-6" },
  { Icon: Smile, className: "top-96 left-[10%] h-5 w-5 -rotate-12" },

  { Icon: Gift, className: "top-28 right-[3%] h-5 w-5 -rotate-12" },
  { Icon: PartyPopper, className: "top-36 right-[11%] h-5 w-5 rotate-12" },
  { Icon: Heart, className: "top-52 right-[5%] h-6 w-6 -rotate-6" },
  { Icon: Cake, className: "top-64 right-[12%] h-5 w-5 rotate-6" },
  { Icon: Star, className: "top-80 right-[4%] h-5 w-5 -rotate-12" },
  { Icon: Sparkles, className: "top-96 right-[10%] h-5 w-5 rotate-12" },

  // Bottom row icons
  { Icon: PartyPopper, className: "bottom-20 left-[4%] h-6 w-6 -rotate-12" },
  { Icon: Heart, className: "bottom-8 left-[12%] h-5 w-5 rotate-6" },
  { Icon: Gift, className: "bottom-14 left-[22%] h-6 w-6 rotate-12" },
  { Icon: Cake, className: "bottom-7 left-[32%] h-5 w-5 -rotate-6" },
  { Icon: Star, className: "bottom-12 left-[42%] h-5 w-5 rotate-12" },
  { Icon: Smile, className: "bottom-8 right-[41%] h-5 w-5 -rotate-6" },
  { Icon: Gift, className: "bottom-14 right-[31%] h-6 w-6 rotate-12" },
  { Icon: Sparkles, className: "bottom-7 right-[21%] h-5 w-5 -rotate-12" },
  { Icon: Heart, className: "bottom-12 right-[12%] h-5 w-5 rotate-6" },
  { Icon: Cake, className: "bottom-20 right-[4%] h-6 w-6 -rotate-6" },
];

export default function CustomGiftBoxSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f7f4ee] px-6 py-20 text-[#132a1e]">
      {/* Darker Black/Charcoal Lucide Icons Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-[#18181b]/55"
      >
        {BG_ICONS.map(({ Icon, className }, index) => (
          <Icon key={index} strokeWidth={1.7} className={`absolute ${className}`} />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#4c6357]">
            Bespoke Experience
          </p>

          <h2
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="mt-2 text-3xl font-bold tracking-tight text-[#132a1e] sm:text-5xl"
          >
            Design Your Custom Gift Box
          </h2>

          <p className="mt-3 text-sm text-[#4c6357] sm:text-base">
            Create a tailored keepsake in four simple steps.
          </p>
        </div>

        {/* 4 Step Cards (Without Numbers) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOM_BOX_STEPS.map((step) => (
            <CustomBoxStepCard key={step.id} step={step} />
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/custom-box"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#132a1e] px-7 py-3.5 text-sm font-medium text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#1e3f2e]"
          >
            <span>Build Your Custom Box</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}