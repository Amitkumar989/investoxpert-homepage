import Image from "next/image";
import { Award, CheckCircle2, HeartHandshake, Shield } from "lucide-react";
import { CORE_VALUES, type CoreValueItem } from "@/data/homepage";

function ValueIcon({ iconKey }: { iconKey: CoreValueItem["iconKey"] }) {
  const cls = "w-11 h-11 text-[#e51a4b] stroke-[1.5]";
  switch (iconKey) {
    case "integrity":
      return <Shield className={cls} aria-hidden="true" />;
    case "accountability":
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case "commitment":
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case "excellence":
      return <Award className={cls} aria-hidden="true" />;
  }
}

export function CoreValues() {
  return (
    <section
      id="values"
      className="w-full bg-white py-16 sm:py-20 lg:py-[80px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        <div className="relative flex flex-col">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 items-start">
            <div className="flex flex-col gap-4 pt-2 lg:pt-6">
              <div>
                <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-medium text-black leading-[1.2] tracking-[-0.005em]">
                  What We Stand For
                </h2>
                <div className="mt-3 w-[50px] h-[3px] bg-black/50" aria-hidden="true" />
              </div>

              <p className="text-[15px] sm:text-[16.5px] font-medium text-black/55 leading-[1.6] max-w-[360px]">
                Guiding every interaction, every relationship, every outcome.
              </p>
            </div>

            <div className="relative h-[260px] sm:h-[360px] lg:h-[440px] w-full rounded-[12px] overflow-hidden shadow-figma-soft">
              <Image
                src="/images/values-hero.png"
                alt="InvestoXpert team gathered together"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
              <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
            </div>
          </div>
          <div className="relative z-10 mt-6 lg:-mt-20 bg-[#fffdfb] rounded-[12px] shadow-figma-cards border border-[#ebe6e6]/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.id}
                className={`p-7 sm:p-8 flex flex-col items-center text-center gap-3.5 ${
                  idx < CORE_VALUES.length - 1
                    ? "border-b sm:border-b-0 lg:border-r border-black/15"
                    : ""
                } ${idx < 2 ? "sm:border-b lg:border-b-0" : ""} ${
                  idx % 2 === 0 ? "sm:border-r lg:border-r" : ""
                }`}
              >
                <ValueIcon iconKey={val.iconKey} />
                <h3 className="text-[15px] sm:text-[16px] font-medium uppercase text-black tracking-[-0.005em]">
                  {val.title}
                </h3>
                <p className="text-[12px] font-light text-black/80 leading-[1.6] tracking-[-0.005em]">
                  {val.description}
                </p>
                <div className="mt-auto pt-2 w-[48px] h-[3px] bg-black/40" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
