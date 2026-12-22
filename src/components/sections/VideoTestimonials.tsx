"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { VIDEO_TESTIMONIALS } from "@/data/homepage";

export function VideoTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = VIDEO_TESTIMONIALS[activeIndex];
  const sideItems = VIDEO_TESTIMONIALS.map((item, idx) => ({ item, idx })).filter(
    ({ idx }) => idx !== activeIndex
  );

  return (
    <section
      id="testimonials"
      className="w-full bg-[#0b1310] py-16 sm:py-20 lg:py-[100px] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-8">
        <div className="lg:w-[235px] shrink-0 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="text-[14px] sm:text-[16px] uppercase tracking-[-0.01em] text-white/90">
              Video Testimonials
            </span>
            <h2 className="text-[28px] sm:text-[32px] font-normal leading-[1.35] tracking-[-0.01em] text-white">
              Their Stories Say It Best
            </h2>
          </div>

          <p className="text-[13.5px] font-medium text-white/80 leading-[1.55] tracking-[-0.01em]">
            Hear from the families and investors who trusted us with one of life&apos;s
            most important decisions.
          </p>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % VIDEO_TESTIMONIALS.length)}
            className="inline-flex items-center gap-3.5 text-[15px] font-medium text-white hover:text-[#e51a4b] transition-colors w-fit cursor-pointer"
          >
            <span className="w-[42px] h-[42px] rounded-full bg-white/15 border border-white/50 flex items-center justify-center">
              <Play className="w-4 h-4 fill-white text-white ml-0.5" aria-hidden="true" />
            </span>
            <span>Watch All Stories</span>
          </button>
        </div>
        <div className="w-full lg:flex-1 max-w-[540px] flex flex-col items-center gap-3.5">
          <div className="w-full rounded-[8px] border border-white/80 overflow-hidden bg-[#0c1411]">
            <div className="relative h-[220px] sm:h-[260px] w-full overflow-hidden">
              <Image
                src={active.image}
                alt={active.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 540px"
              />
              <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
              <button
                type="button"
                aria-label={`Play testimonial from ${active.name}`}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[66px] h-[66px] rounded-full bg-white/20 backdrop-blur-sm border border-white/60 flex items-center justify-center hover:bg-[#e51a4b] hover:border-[#e51a4b] transition-colors cursor-pointer"
              >
                <Play className="w-6 h-6 fill-white text-white ml-1" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:px-7 sm:py-5 flex flex-col gap-3">
              <blockquote className="text-[12.5px] font-medium text-white/95 leading-[1.6] tracking-[-0.01em]">
                â€œ{active.quote}â€
              </blockquote>
              <p className="text-[12px] font-bold text-white tracking-[-0.01em]">
                â€” {active.name},
                <br />
                <span className="italic font-normal text-white/85">
                  {active.role}, {active.city}
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3" role="tablist" aria-label="Select testimonial">
            {VIDEO_TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show testimonial from ${t.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                  idx === activeIndex ? "bg-[#e51a4b]" : "bg-[#d9d9d9] hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="w-full lg:w-[290px] shrink-0 flex flex-col gap-4">
          {sideItems.map(({ item, idx }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group w-full flex items-center gap-3.5 rounded-[4px] bg-[#0c1411] border border-[#312b2b] hover:border-[#e51a4b]/70 overflow-hidden text-left transition-colors cursor-pointer"
            >
              <div className="relative w-[104px] h-[98px] shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  sizes="104px"
                />
                <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
                <span className="absolute right-2 bottom-2 w-[30px] h-[30px] rounded-full bg-white/20 border border-white/50 flex items-center justify-center group-hover:bg-[#e51a4b] group-hover:border-[#e51a4b] transition-colors">
                  <Play className="w-3 h-3 fill-white text-white ml-0.5" aria-hidden="true" />
                </span>
              </div>

              <div className="pr-3 py-2 flex flex-col gap-0.5 min-w-0">
                <span className="text-[14px] font-bold text-white truncate">
                  {item.name}
                </span>
                <span className="text-[11px] font-normal text-white/80">
                  InvestoXpert in{" "}
                  <span className="text-[#e51a4b] font-medium">{item.city}</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
