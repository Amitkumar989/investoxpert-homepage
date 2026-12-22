import Image from "next/image";
import { DEVELOPER_LOGOS } from "@/data/homepage";

export function TrustedDevelopers() {
  return (
    <section
      aria-label="Our Trusted Developers"
      className="w-full bg-[#f7f8f8] backdrop-blur-[15px] border-b border-[#ebeded]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16 py-6 md:py-7 lg:py-0 lg:min-h-[120px] flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
        <div className="flex items-center justify-between lg:justify-start gap-6 shrink-0">
          <div className="flex items-center gap-6">
            <h2 className="font-manrope font-semibold uppercase text-[12px] leading-[18px] text-[#1a1a18] w-[88px] text-left">
              Our Trusted Developers
            </h2>
            <div className="hidden lg:block w-px h-10 bg-black/80" aria-hidden="true" />
          </div>
          <span className="lg:hidden inline-flex items-center justify-center rounded-[7px] border border-black px-3.5 h-[34px] text-[11px] font-normal text-black whitespace-nowrap">
            &amp; 50+ More
          </span>
        </div>
        <div className="flex items-center gap-8 md:gap-9 lg:gap-0 lg:justify-between flex-1 min-w-0 overflow-x-auto md:flex-wrap md:overflow-visible lg:flex-nowrap no-scrollbar snap-x snap-mandatory py-1">
          {DEVELOPER_LOGOS.map((logo) => (
            <div
              key={logo.id}
              className="shrink-0 snap-start flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="object-contain shrink-0"
                style={{ width: logo.width, height: logo.height }}
              />
            </div>
          ))}
          <span className="hidden lg:inline-flex shrink-0 items-center justify-center rounded-[7px] border border-black px-4 h-[40px] text-[12px] font-normal text-black whitespace-nowrap">
            &amp; 50+ More
          </span>
        </div>
      </div>
    </section>
  );
}
