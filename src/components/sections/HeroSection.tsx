import Image from "next/image";
import Link from "next/link";
import { HeroSearchBar } from "./HeroSearchBar";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[680px] md:min-h-[780px] lg:min-h-[860px] xl:min-h-[920px] flex flex-col justify-between overflow-hidden bg-black"
    >
      <div
        className="absolute inset-0 lg:left-[26%] xl:left-[28%] pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-bg.png"
          alt="Happy Indian family in their new modern home"
          fill
          preload
          className="object-cover object-[42%_20%] md:object-[48%_20%] lg:object-[40%_18%]"
          sizes="(max-width: 1024px) 100vw, 74vw"
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.62) 48%, rgba(0, 0, 0, 0.85) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, #000000 0%, #000000 26%, rgba(0, 0, 0, 0.88) 38%, rgba(0, 0, 0, 0.34) 56%, rgba(0, 0, 0, 0) 76%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-28 pointer-events-none bg-gradient-to-b from-black/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-t from-black/55 to-transparent"
        aria-hidden="true"
      />
      <header className="relative z-20 w-full">
        <div className="mx-auto w-full max-w-[1320px] px-6 md:px-12 lg:px-16 py-6 md:py-7 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center shrink-0"
            aria-label="InvestoXpert Home"
          >
            <Image
              src="/images/logo.svg"
              alt="InvestoXpert"
              width={142}
              height={60}
              loading="eager"
              className="w-[116px] sm:w-[132px] lg:w-[142px] h-auto"
            />
          </Link>

          <nav aria-label="Primary">
            <Link
              href="#faq"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 h-[46px] sm:h-[56px] lg:h-[64px] text-sm sm:text-[15px] lg:text-[16px] font-medium text-[#32353b] hover:bg-[#e51a4b] hover:text-white transition-colors shadow-sm backdrop-blur-[2px]"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      </header>
      <div className="relative z-10 w-full mx-auto max-w-[1320px] px-6 md:px-12 lg:px-16 pt-8 pb-10 md:pt-14 md:pb-14 lg:pt-16 lg:pb-16 flex flex-col gap-10 md:gap-12 lg:gap-14">
        <div className="max-w-[540px] lg:max-w-[560px] flex flex-col gap-4 sm:gap-5">
          <p className="font-medium uppercase text-xs sm:text-base md:text-lg lg:text-[24px] xl:text-[26px] leading-[1.4] tracking-[-0.005em] text-white">
            Trusted by 10,000+ Property Buyers
          </p>

          <h1 className="text-white tracking-[-0.01em]">
            <span className="block font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[88px] xl:text-[100px] leading-[1.02]">
              Indiaâ€™s
            </span>
            <span className="block font-bold text-xl sm:text-2xl md:text-[28px] lg:text-[32px] leading-[1.25] mt-1">
              <span className="text-[#e51a4b]">#1 </span>
              <span>Real Estate Partner</span>
            </span>
          </h1>

          <p className="max-w-[490px] text-sm sm:text-[15px] md:text-base lg:text-[18px] leading-[1.6] tracking-[-0.005em] text-white/90">
            We don&apos;t just help you find a property. From identifying high-potential
            opportunities to supporting you beyond the purchase, InvestoXpert brings the
            expertise needed to help you invest with confidence all across India.
          </p>
        </div>

        <HeroSearchBar />
      </div>
    </section>
  );
}
