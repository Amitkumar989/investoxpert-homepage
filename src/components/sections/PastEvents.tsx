import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Users } from "lucide-react";
import { PAST_EVENTS } from "@/data/homepage";

export function PastEvents() {
  return (
    <section
      id="past-events"
      className="w-full bg-white py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-8">
        <div className="lg:w-[255px] shrink-0 flex flex-col gap-4">
          <span className="text-[14px] font-semibold uppercase text-[#e51a4b] tracking-wide">
            Past Events
          </span>
          <h2 className="text-[21px] sm:text-[24px] font-semibold text-black leading-[1.3]">
            Meet, Learn &amp; Grow Together
          </h2>
          <p className="text-[12px] font-light text-black/80 leading-[1.6]">
            We bring homebuyers, investors, and experts together through events that
            help you learn, connect, and make better property decisions.
          </p>
          <Link
            href="#faq"
            className="mt-1 inline-flex items-center gap-4 rounded-[5px] bg-[#e51a4b] hover:bg-[#c81540] px-4 py-2.5 text-[12px] font-medium text-white w-fit transition-colors"
          >
            <span>View All Events</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative flex-1 flex flex-col sm:flex-row items-stretch gap-3 min-w-0">
          {PAST_EVENTS.map((ev) => (
            <article
              key={ev.id}
              className={`group relative h-[210px] sm:h-[220px] rounded-[8px] overflow-hidden bg-[#d9d9d9] ${
                ev.featured ? "sm:flex-[1.85]" : "sm:flex-1"
              }`}
            >
              <Image
                src={ev.image}
                alt={ev.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-transparent via-black/25 to-black/90"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-3.5 flex flex-col gap-1 text-white">
                <h3 className="text-[10px] font-bold uppercase leading-[1.25] tracking-[-0.01em]">
                  {ev.title}
                </h3>
                <p className="text-[9.5px] font-light text-white/85">{ev.city}</p>
                <div className="flex items-center gap-1.5 text-[9.5px] text-white/90 pt-0.5">
                  <Users className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{ev.attendees}</span>
                </div>
              </div>
            </article>
          ))}

          <button
            type="button"
            aria-label="Next events"
            className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#e51a4b]/30 bg-white text-[#e51a4b] items-center justify-center shadow-md hover:bg-[#e51a4b] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
