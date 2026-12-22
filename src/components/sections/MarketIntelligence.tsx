import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MARKET_INSIGHTS } from "@/data/homepage";

export function MarketIntelligence() {
  return (
    <section
      id="market-intelligence"
      className="relative w-full bg-white border-t border-[#eff4f7] py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col gap-10">
        <div className="max-w-[564px] flex flex-col gap-2.5">
          <span className="text-[15px] sm:text-[17px] font-medium uppercase text-[#e51a4b] tracking-wide">
            Market Intelligence
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-medium text-[#070a0f]">
            Insights That Move Markets
          </h2>
          <p className="text-[12px] sm:text-[13px] font-normal text-black/50 leading-[1.6] max-w-[464px]">
            Stay ahead with expert perspectives, industry developments, and market
            analysis shaping the future of real estate.
          </p>
        </div>
        <div className="relative">
          <button
            type="button"
            aria-label="Previous market insights"
            className="hidden xl:flex absolute -left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#e51a4b]/30 bg-white text-[#e51a4b] items-center justify-center shadow-sm hover:bg-[#e51a4b] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {MARKET_INSIGHTS.map((article) => (
              <article
                key={article.id}
                className="group bg-white rounded-[8px] border-[1.5px] border-[#ebe6e6] p-3.5 sm:p-4 flex flex-col sm:flex-row gap-4 shadow-figma-soft transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative w-full sm:w-[210px] xl:w-[235px] h-[180px] shrink-0 rounded-[7px] overflow-hidden bg-[#717171]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 240px"
                  />
                </div>
                <div className="flex flex-col gap-3 flex-1 min-w-0 justify-between py-0.5">
                  <div className="flex flex-col gap-2.5">
                    <span className="inline-flex w-fit items-center rounded-[4px] bg-[#e51a4b] px-3 py-1 text-[10px] font-medium text-white">
                      {article.badge}
                    </span>

                    <h3 className="text-[15px] font-medium text-black leading-[1.35] line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-[11px] font-light text-black/75 leading-[1.55] line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#f2f2f2]">
                    <Link
                      href="#faq"
                      className="text-[11px] font-medium text-[#111111]/60 hover:text-[#e51a4b] transition-colors"
                    >
                      Read more...
                    </Link>

                    <span className="inline-flex items-center justify-center rounded-[2px] border border-black/70 px-2 py-1 h-[20px]">
                      <Image
                        src={article.publicationLogo}
                        alt={article.publicationName}
                        width={article.publicationWidth}
                        height={article.publicationHeight}
                        className="h-[10px] w-auto object-contain"
                      />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next market insights"
            className="hidden xl:flex absolute -right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#e51a4b]/30 bg-white text-[#e51a4b] items-center justify-center shadow-sm hover:bg-[#e51a4b] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
