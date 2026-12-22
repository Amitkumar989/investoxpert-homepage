import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, HelpCircle, Phone } from "lucide-react";
import { FaqAccordion } from "./FaqAccordion";

export function FaqSection() {
  return (
    <section id="faq" className="w-full bg-white pt-16 sm:pt-20 pb-0">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px] grid grid-cols-1 lg:grid-cols-[1.15fr_0.9fr] gap-10 lg:gap-12 items-center pb-14 lg:pb-16">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-6 h-px bg-[#e51a4b]" aria-hidden="true" />
            <span className="text-[13px] sm:text-[14px] font-semibold uppercase text-[#e51a4b] tracking-wide">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.2] tracking-[-0.01em] text-black">
            Every Great Investment Starts with{" "}
            <span className="text-[#e41d25]">a Conversation</span>
          </h2>

          <p className="text-[14px] sm:text-[16px] font-light text-black/80 leading-[1.8] max-w-[620px]">
            Whether you&apos;re buying your first home or expanding your portfolio,
            connect with our advisors to discover opportunities aligned with your
            goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
            <a
              href="mailto:info@investoxpert.com?subject=Schedule%20a%20Free%20Consultation"
              className="inline-flex items-center justify-center gap-3 rounded-[4px] bg-[#e51a4b] hover:bg-[#c81540] px-6 py-4 text-[11.5px] sm:text-[12px] font-medium uppercase text-white transition-colors"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Schedule A Free Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="tel:+919880083870"
              className="inline-flex items-center justify-center gap-3 rounded-[4px] bg-black/55 hover:bg-black px-6 py-4 text-[11.5px] sm:text-[12px] font-medium uppercase text-white transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Talk To An Investment Advisor</span>
            </a>
          </div>
        </div>

        <div className="relative h-[280px] sm:h-[360px] lg:h-[390px] w-full rounded-[8px] overflow-hidden shadow-figma-soft">
          <Image
            src="/images/faq-banner.png"
            alt="InvestoXpert advisors assisting clients"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.45) 100%)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
      <div className="w-full bg-[#faf9f9] border-t border-[#ebeded]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px] py-10 sm:py-12 flex flex-col lg:flex-row gap-10 lg:gap-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 lg:pr-10 lg:border-r lg:border-[#dddddd] lg:w-[440px] shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#e51a4b]/10 flex items-center justify-center shrink-0">
              <HelpCircle className="w-10 h-10 sm:w-12 sm:h-12 text-[#e51a4b] stroke-[1.5]" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-[19px] font-medium text-black">
                Still have questions?
              </h3>
              <p className="text-[12.5px] font-light text-black/75 leading-[1.7] max-w-[260px]">
                Explore answers to some of the most common queries from investors
                like you.
              </p>
              <Link
                href="#faq"
                className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#e51a4b] hover:opacity-80 transition-opacity w-fit"
              >
                <span>VIEW ALL FAQs</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <FaqAccordion />
        </div>
      </div>
    </section>
  );
}
