import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MARKET_CITIES } from "@/data/homepage";

export function ExploreMarkets() {
  return (
    <section
      id="explore-markets"
      className="w-full bg-white pb-16 sm:pb-20 lg:pb-[100px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-12">
          <div className="max-w-[504px] flex flex-col gap-2">
            <span className="text-[16px] font-medium text-[#e51a4b]">
              Explore Market
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-medium text-[#070a0f] leading-[1.35]">
              Fastest Growing Real Estate Markets in India
            </h2>
          </div>

          <p className="max-w-[439px] text-[14px] sm:text-[16px] font-light text-[#a7a7a7] leading-[1.5]">
            Explore high potential cities driving Indiaâ€™s real estate growth and
            investment returns.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {MARKET_CITIES.map((city) => (
            <article
              key={city.id}
              className="group bg-white rounded-[6px] overflow-hidden shadow-figma-soft border border-[#ebeded]/70 flex flex-col transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-[136px] w-full overflow-hidden">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                />
              </div>

              <div className="p-4 flex flex-col gap-2.5 flex-1">
                <h3 className="text-[16px] font-medium text-black">
                  {city.name}
                </h3>

                <div className="flex items-center gap-2 text-[12px]">
                  <span className="font-light text-[#8d8d8d]">Avg Price</span>
                  <span className="font-medium text-[#474248]">
                    <span className="font-inter font-light">â‚¹</span> {city.avgPrice}/{" "}
                    <span className="text-[#abaaaa]">sq. ft.</span>
                  </span>
                </div>

                <Link
                  href="#featured-projects"
                  className="mt-auto inline-flex items-center justify-between w-full rounded-[4px] border border-[#dddddd] px-3 py-1.5 text-[12px] font-medium text-[#a4a4a4] group-hover:border-[#e51a4b] group-hover:text-[#e51a4b] transition-colors"
                >
                  <span>{city.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
