import Image from "next/image";
import {
  Building2,
  FileCheck2,
  Headset,
  Home,
  Landmark,
  MapPin,
} from "lucide-react";
import { JOURNEY_STEPS, type JourneyStep } from "@/data/homepage";

function StepIcon({ iconKey }: { iconKey: JourneyStep["iconKey"] }) {
  const cls = "w-10 h-10 sm:w-12 sm:h-12 text-[#e51a4b] stroke-[1.5]";
  switch (iconKey) {
    case "select":
      return <Home className={cls} aria-hidden="true" />;
    case "expert":
      return <Building2 className={cls} aria-hidden="true" />;
    case "visit":
      return <MapPin className={cls} aria-hidden="true" />;
    case "loan":
      return <Landmark className={cls} aria-hidden="true" />;
    case "book":
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case "support":
      return <Headset className={cls} aria-hidden="true" />;
  }
}

export function InvestmentJourney() {
  return (
    <section
      id="investment-journey"
      className="w-full bg-white py-12 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col items-center gap-10 lg:gap-12">
        <div className="relative w-full rounded-[6px] overflow-hidden bg-[#00060d] grid grid-cols-1 lg:grid-cols-[1fr_1.08fr] min-h-[340px]">
          <div className="p-8 sm:p-12 lg:pl-14 flex flex-col justify-center gap-4 z-10">
            <div>
              <p className="text-[15px] font-medium uppercase text-[#e51a4b] tracking-[-0.005em]">
                Our Investment Journey
              </p>
              <div className="mt-1.5 h-px w-[210px] bg-[#e51a4b]" aria-hidden="true" />
            </div>

            <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-medium text-white leading-[1.28] tracking-[-0.005em] max-w-[440px]">
              Buy Your Dream Home with Confidence
            </h2>

            <p className="text-[14px] font-light text-white/85 leading-[1.7] max-w-[400px]">
              Finding the right home doesn&apos;t have to be complicated. Our team guides
              you from property search to home ownership.
            </p>
          </div>

          <div className="relative min-h-[240px] lg:min-h-full overflow-hidden">
            <Image
              src="/images/journey-banner.png"
              alt="InvestoXpert advisor consulting with a couple over property models"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 580px"
            />
          </div>
        </div>
        <div className="flex flex-col items-center text-center gap-3 max-w-[440px]">
          <p className="text-[15px] sm:text-[16px] font-light uppercase text-[#00060d] tracking-[0.04em]">
            Our Commitment. Your Growth.
          </p>
          <div className="w-[240px] h-px bg-[#e51a4b]" aria-hidden="true" />
          <p className="text-[12px] sm:text-[13px] text-[#00060d]/80 leading-[1.7]">
            Our experts guide you through every stage with clear advice, honest
            support, and complete transparency.
          </p>
        </div>
        <div className="relative w-full max-w-[1040px] flex flex-col gap-10 lg:gap-12 pt-2 pb-4">
          <div
            className="hidden lg:block absolute left-1/2 top-4 bottom-8 -translate-x-1/2 w-[2px] bg-[#e51a4b]/25"
            aria-hidden="true"
          />

          {JOURNEY_STEPS.map((step) => {
            const isRight = step.side === "right";
            return (
              <div
                key={step.id}
                className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center"
              >
                <span
                  className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#e51a4b] ring-4 ring-[#e51a4b]/15 z-10"
                  aria-hidden="true"
                />
                <div
                  className={`relative h-[210px] sm:h-[230px] w-full rounded-[8px] overflow-hidden shadow-figma-soft ${
                    isRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 460px"
                  />
                </div>
                <div
                  className={`flex items-center gap-5 sm:gap-6 ${
                    isRight
                      ? "lg:order-2 lg:flex-row"
                      : "lg:order-1 lg:flex-row-reverse lg:text-right"
                  }`}
                >
                  <div className="w-[84px] h-[84px] sm:w-[110px] sm:h-[110px] rounded-full bg-[#e51a4b]/15 flex items-center justify-center shrink-0">
                    <StepIcon iconKey={step.iconKey} />
                  </div>

                  <div
                    className={`flex gap-4 sm:gap-5 items-start ${
                      isRight ? "" : "lg:flex-row-reverse"
                    }`}
                  >
                    <span className="text-[30px] sm:text-[35px] font-normal text-black leading-none shrink-0">
                      {step.number}
                    </span>

                    <div
                      className={`flex flex-col gap-2 ${
                        isRight ? "items-start" : "lg:items-end items-start"
                      }`}
                    >
                      <h3 className="text-[19px] sm:text-[21px] font-normal text-black leading-tight">
                        {step.title}
                      </h3>
                      <div className="w-6 h-[1.5px] bg-[#111111]" aria-hidden="true" />
                      <p className="text-[12px] font-medium text-black">
                        {step.subtitle}
                      </p>
                      <p className="text-[11.5px] font-normal text-black/70 leading-[1.65] max-w-[280px]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
