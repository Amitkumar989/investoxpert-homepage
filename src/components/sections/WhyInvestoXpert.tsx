import Link from "next/link";
import { ArrowRight, BarChart3, Compass, Headset, ShieldCheck } from "lucide-react";
import { WHY_FEATURES, type WhyFeature } from "@/data/homepage";

function WhyIcon({ iconKey, color }: { iconKey: WhyFeature["iconKey"]; color: string }) {
  const props = { className: "w-5 h-5", style: { color }, "aria-hidden": true as const };
  switch (iconKey) {
    case "verified":
      return <ShieldCheck {...props} />;
    case "advisory":
      return <Compass {...props} />;
    case "research":
      return <BarChart3 {...props} />;
    case "assistance":
      return <Headset {...props} />;
  }
}

export function WhyInvestoXpert() {
  return (
    <section
      id="why-investoxpert"
      className="w-full bg-[#f4f2f1] py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16 xl:gap-[100px]">
        <div className="lg:w-[270px] shrink-0 flex flex-col gap-3">
          <span className="text-[12px] font-medium uppercase tracking-wider text-[#e51a4b]">
            Why InvestoXpert
          </span>
          <h2 className="text-[22px] sm:text-[25px] font-medium text-[#070a0f] leading-[1.3]">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="text-[12.5px] font-light text-[#070a0f]/80 leading-[1.65]">
            Backed by market expertise, trusted partnerships, and a client-first
            approach, we help investors make informed real estate decisions with
            confidence.
          </p>
          <Link
            href="#values"
            className="mt-2 inline-flex items-center gap-3 text-[12px] font-medium text-black hover:text-[#e51a4b] transition-colors w-fit"
          >
            <span>Know more about us</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#e51a4b]" aria-hidden="true" />
          </Link>
        </div>
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {WHY_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="bg-white rounded-[8px] border border-[#dddddd]/60 p-5 sm:p-6 shadow-figma-why flex flex-col gap-3 min-h-[224px] transition-transform duration-200 hover:-translate-y-1"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: feature.bgColor }}
              >
                <WhyIcon iconKey={feature.iconKey} color={feature.iconColor} />
              </div>

              <h3 className="text-[13px] font-semibold text-[#111111] tracking-[-0.01em] mt-1">
                {feature.title}
              </h3>

              <p className="text-[12px] font-light text-[#111111]/80 leading-[1.6] tracking-[-0.01em]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
