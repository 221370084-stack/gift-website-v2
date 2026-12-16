import Image from "next/image";

export default function HeroArtwork({ src, alt }) {
  return (
    <div className="hero-artwork relative z-10 mt-10 flex items-center justify-center md:mt-20">
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={480}
          height={480}
          priority
          className="h-[330px] w-auto object-contain md:h-[430px]"
        />
      ) : (
        <div className="flex h-[320px] w-[280px] items-center justify-center rounded-2xl border border-dashed border-[#1F1A17]/25 bg-white/40 px-6 text-center text-sm font-medium text-[#1F1A17]/70 md:h-[400px] md:w-[350px]">
          {alt} Image Slot
        </div>
      )}
    </div>
  );
}