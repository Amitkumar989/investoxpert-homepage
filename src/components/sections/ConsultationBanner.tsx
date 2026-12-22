import Image from "next/image";
import Link from "next/link";

export function ConsultationBanner() {
  return (
    <section
      aria-label="Schedule a Free Consultation"
      className="relative w-full min-h-[360px] sm:min-h-[420px] lg:min-h-[465px] flex items-center overflow-hidden bg-[#120e0a]"
    >
      <Image
        src="/images/mid-banner.png"
        alt=""
        fill
        className="object-cover object-right scale-110 blur-md opacity-70"
        sizes="100vw"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0d0906]/95 via-[#0d0906]/75 to-[#0d0906]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[160px] py-16">
        <div className="max-w-[640px] flex flex-col gap-4">
          <p className="text-sm sm:text-base lg:text-[20px] font-normal uppercase tracking-[0.04em] text-white/90">
            Your Journey Starts Here
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-medium text-white leading-[1.15] tracking-[-0.01em]">
            Schedule a Free Consultation
          </h2>
          <p className="max-w-[540px] text-sm sm:text-[15px] font-light text-white/85 leading-[1.65]">
            A home is more than just a place, it&apos;s where your story begins. We&apos;re
            here to listen, guide, and make your dream home a reality, step by step.
          </p>
          <div className="pt-3">
            <Link
              href="#faq"
              className="inline-flex items-center justify-center rounded-[6px] bg-[#e51a4b] hover:bg-[#c81540] px-7 py-3 text-[13px] sm:text-[14px] font-medium text-white transition-colors shadow-md"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
