import Image from "next/image";
import Link from "next/link";
import { AWARDS_LIST } from "@/data/homepage";

export function AwardsRecognition() {
  return (
    <section
      id="awards"
      className="w-full bg-[#eff4f7] border-t border-[#eff4f7] py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col gap-10">
        <div className="max-w-[564px] flex flex-col gap-2.5">
          <span className="text-[15px] font-medium uppercase text-[#e51a4b] tracking-[-0.01em]">
            Award &amp; Recognition
          </span>
          <h2 className="text-[22px] sm:text-[26px] font-medium text-black tracking-[-0.01em]">
            A Decade of Trust. A Legacy of Excellence.
          </h2>
          <p className="text-[12px] sm:text-[13px] font-normal text-black/50 leading-[1.6] max-w-[464px]">
            Our achievements are a reflection of the trust of our clients, the
            strength of our partnerships, and our commitment to raising industry
            standards.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {AWARDS_LIST.map((award) => (
            <article
              key={award.id}
              className="group bg-white rounded-[8px] border-[1.5px] border-[#ebe6e6] p-3.5 sm:p-4 flex flex-col sm:flex-row gap-4 shadow-figma-soft transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative w-full sm:w-[210px] xl:w-[235px] h-[180px] shrink-0 rounded-[7px] overflow-hidden bg-[#d9d9d9]">
                <Image
                  src={award.image}
                  alt={award.title}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 240px"
                />
              </div>
              <div className="flex flex-col gap-3 flex-1 min-w-0 justify-between py-0.5">
                <div className="flex flex-col gap-2.5">
                  <span className="inline-flex w-fit items-center rounded-[4px] bg-[#e51a4b] px-4 py-1 text-[10px] font-semibold text-white">
                    {award.badge}
                  </span>

                  <h3 className="text-[15px] font-medium text-black leading-[1.35]">
                    {award.title}
                  </h3>

                  <p className="text-[11px] font-light text-black/75 leading-[1.55]">
                    {award.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#f2f2f2]">
                  <Link
                    href="#faq"
                    className="text-[11px] font-medium text-[#111111]/60 hover:text-[#e51a4b] transition-colors"
                  >
                    Read more...
                  </Link>

                  {award.publicationLogo ? (
                    <span className="inline-flex items-center justify-center rounded-[2px] border border-black/70 px-2 py-0.5 h-[20px]">
                      <Image
                        src={award.publicationLogo}
                        alt={award.publicationName || "Publication"}
                        width={22}
                        height={14}
                        className="h-[12px] w-auto object-contain"
                      />
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-[#111111]">
                      {award.publicationText}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <Link
          href="#faq"
          className="w-full bg-[#e51a4b] hover:bg-[#c81540] text-white text-center font-medium text-[13px] sm:text-[14px] py-3 rounded-[5px] transition-colors shadow-sm"
        >
          Click Here To View All
        </Link>
      </div>
    </section>
  );
}
