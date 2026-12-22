import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section
      aria-label="Connect With Us"
      className="w-full bg-[#ebebeb] border-y border-[#d9d9d9] overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] py-14 sm:py-16 lg:py-[72px] grid grid-cols-1 lg:grid-cols-[1.2fr_0.85fr] items-center gap-10 lg:gap-4">
        <div className="flex flex-col gap-5 z-10">
          <h2 className="text-[32px] sm:text-[44px] lg:text-[52px] font-medium text-[#111111] leading-[1.18] tracking-[-0.01em] capitalize max-w-[700px]">
            Your dream home is just one connection away
          </h2>
          <p className="text-[15px] sm:text-[18px] lg:text-[20px] font-normal text-[#111111]/85 leading-[1.7] tracking-[-0.005em] max-w-[660px]">
            A personalized experience, expert guidance, and the right opportunities,
            all connected to help you invest with confidence.
          </p>
          <div className="pt-2">
            <Link
              href="#faq"
              className="inline-flex items-center gap-5 rounded-[8px] bg-[#e51a4b] hover:bg-[#c81540] px-6 py-3.5 text-[16px] sm:text-[18px] font-medium text-white transition-colors shadow-sm"
            >
              <span>Connect With Us Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] w-full flex items-end justify-center">
          <Image
            src="/images/cta-banner.png"
            alt="Smiling Indian family holding a model house"
            fill
            className="object-contain object-bottom mix-blend-multiply"
            sizes="(max-width: 1024px) 100vw, 520px"
          />
        </div>
      </div>
    </section>
  );
}
