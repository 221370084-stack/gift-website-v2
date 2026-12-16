import Image from "next/image";

export default function NewYearSaleSection() {
  return (
    <section className="w-full bg-[#e9e2d7] p-0 text-[#11241a]">
      <div className="relative w-full overflow-hidden">
        <Image
          src="/main-photo.jpeg"
          alt="The Gifts Your Loved Ones Deserve"
          width={1920}
          height={820}
          sizes="100vw"
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}