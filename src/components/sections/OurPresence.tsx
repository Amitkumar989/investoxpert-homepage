import Image from "next/image";
import Link from "next/link";
import { Building2, Clock, Handshake, Mail, MapPin, Phone, Users } from "lucide-react";
import {
  OFFICE_LOCATIONS,
  PRESENCE_STATS,
  type PresenceStat,
} from "@/data/homepage";

function StatIcon({ iconKey }: { iconKey: PresenceStat["iconKey"] }) {
  const cls = "w-10 h-10 sm:w-12 sm:h-12 text-white shrink-0 stroke-[1.5]";
  switch (iconKey) {
    case "building":
      return <Building2 className={cls} aria-hidden="true" />;
    case "advisors":
      return <Users className={cls} aria-hidden="true" />;
    case "meetings":
      return <Handshake className={cls} aria-hidden="true" />;
    case "panIndia":
      return <MapPin className={cls} aria-hidden="true" />;
  }
}

export function OurPresence() {
  return (
    <section
      id="our-presence"
      className="w-full bg-white py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px] flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8">
          <div className="max-w-[425px] flex flex-col gap-2">
            <span className="text-[15px] font-medium uppercase text-[#e51a4b]">
              Our Presence
            </span>
            <h2 className="text-[22px] sm:text-[26px] font-medium text-[#070a0f]">
              Across Cities. United by Expertise.
            </h2>
          </div>
          <p className="max-w-[600px] text-[13px] font-light text-black/55 leading-[1.6]">
            Our growing presence across India allows us to deliver local market
            insights and personalized support wherever your real estate journey
            takes you.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-7">
          {OFFICE_LOCATIONS.map((office) => (
            <article
              key={office.id}
              className="group bg-white rounded-[12px] overflow-hidden shadow-figma-soft border border-[#ebeded]/80 flex flex-col transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-[160px] w-full overflow-hidden">
                <Image
                  src={office.image}
                  alt={`${office.city} office`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="absolute top-2.5 left-2.5 rounded-[6px] bg-[#e51a4b] px-3 py-1.5 text-[10px] font-medium text-white shadow-sm">
                  {office.badge}
                </span>
              </div>
              <div className="p-3.5 flex flex-col gap-2.5 flex-1">
                <h3 className="text-[17px] font-medium text-[#222222]">
                  {office.city}
                </h3>

                <ul className="flex flex-col gap-2 text-[10.5px] text-black/60 leading-[1.45]">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#e51a4b] mt-0.5" aria-hidden="true" />
                    <span>{office.address}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="w-3.5 h-3.5 shrink-0 text-[#e51a4b]" aria-hidden="true" />
                    <span>{office.hours}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-3.5 h-3.5 shrink-0 text-[#e51a4b]" aria-hidden="true" />
                    <a
                      href={`tel:${office.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[#e51a4b] transition-colors"
                    >
                      {office.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 shrink-0 text-[#e51a4b]" aria-hidden="true" />
                    <a
                      href={`mailto:${office.email}`}
                      className="hover:text-[#e51a4b] transition-colors truncate"
                    >
                      {office.email}
                    </a>
                  </li>
                </ul>

                <div className="mt-auto pt-3 grid grid-cols-2 gap-2">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(office.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-[3px] border border-[#dddddd] px-2 py-2 text-[10px] font-medium text-black hover:border-[#e51a4b] hover:text-[#e51a4b] transition-colors whitespace-nowrap"
                  >
                    <span>View On Maps</span>
                    <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                  <Link
                    href="#faq"
                    className="inline-flex items-center justify-center rounded-[3px] bg-[#e51a4b] hover:bg-[#c81540] px-2 py-2 text-[10px] font-medium text-white transition-colors whitespace-nowrap"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div
          className="w-full rounded-[14px] px-6 sm:px-10 py-8 sm:py-9 text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 items-center"
          style={{
            background:
              "linear-gradient(90deg, rgba(28, 3, 9, 1) 0%, rgba(130, 15, 43, 1) 50%, rgba(28, 3, 9, 1) 100%)",
          }}
        >
          {PRESENCE_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex items-center gap-4 lg:justify-center lg:px-6 ${
                idx < PRESENCE_STATS.length - 1
                  ? "lg:border-r lg:border-white/70"
                  : ""
              }`}
            >
              <StatIcon iconKey={stat.iconKey} />
              <div className="flex flex-col">
                {stat.value && (
                  <span className="text-[28px] sm:text-[32px] font-normal leading-none mb-1">
                    {stat.value}
                  </span>
                )}
                <span className="text-[13.5px] font-medium leading-snug">
                  {stat.label}
                </span>
                <span className="text-[11px] font-light text-white/80 leading-snug max-w-[160px]">
                  {stat.subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
