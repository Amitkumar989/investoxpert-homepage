"use client";

import { useState } from "react";
import { ChevronDown, Mic, Search, Sparkles } from "lucide-react";

type SearchTab = "Buy" | "Rent" | "AI";

const PROPERTY_TYPES = ["Residential", "Commercial", "Luxury Villas", "Plots"];

export function HeroSearchBar() {
  const [activeTab, setActiveTab] = useState<SearchTab>("Buy");
  const [propertyType, setPropertyType] = useState<string>("Residential");
  const [query, setQuery] = useState<string>("");
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const label = query.trim() || "all micro-markets";
    setSubmittedNotice(`Showing ${activeTab} Â· ${propertyType} matches for "${label}"`);
    const target = document.getElementById("featured-projects");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Property search mode"
        className="inline-flex rounded-t-[8px] overflow-hidden border border-white/50 border-b-0 backdrop-blur-[10.5px]"
      >
        {(["Buy", "Rent", "AI"] as SearchTab[]).map((tab) => {
          const isActive = activeTab === tab;
          const inactiveBg =
            tab === "Rent" ? "bg-white/20" : tab === "AI" ? "bg-white/10" : "bg-white/30";
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab);
                setSubmittedNotice(null);
              }}
              className={`px-6 sm:px-10 md:px-12 lg:px-14 py-3 sm:py-3.5 lg:py-4 text-base sm:text-lg md:text-xl lg:text-[22px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                isActive
                  ? "bg-white/50 text-white"
                  : `${inactiveBg} text-white/75 hover:bg-white/30 hover:text-white`
              }`}
            >
              <span>{tab}</span>
              {tab === "AI" && (
                <Sparkles className="w-5 h-5 lg:w-[22px] lg:h-[22px] text-white" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
      <form
        onSubmit={handleSubmit}
        className="w-full bg-white/95 backdrop-blur-[10.5px] border border-white/60 rounded-b-[8px] rounded-tr-[8px] px-5 py-5 md:px-8 md:py-7 lg:px-9 lg:py-8 shadow-2xl"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-0">
          <div className="flex flex-col gap-1.5 lg:pr-8 lg:w-[240px] xl:w-[260px] shrink-0">
            <label
              htmlFor="hero-property-type"
              className="text-xs font-medium uppercase tracking-wider text-[#605f61]"
            >
              Type
            </label>
            <div className="relative flex items-center border-b border-[#ebeded] lg:border-b-0 pb-2.5 lg:pb-0">
              <select
                id="hero-property-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full appearance-none bg-transparent pr-7 text-lg sm:text-[20px] lg:text-[23px] font-medium leading-[1.4] text-[#111111] focus:outline-none cursor-pointer"
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-5 h-5 text-[#32353b] pointer-events-none absolute right-0"
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="hidden lg:block w-px h-12 bg-[#dddddd] shrink-0" aria-hidden="true" />
          <div className="flex-1 min-w-0 flex flex-col gap-1.5 lg:px-8">
            <label
              htmlFor="hero-search-query"
              className="text-xs font-medium uppercase tracking-wider text-[#605f61]"
            >
              Where
            </label>
            <div className="flex items-center gap-3 border-b border-[#ebeded] lg:border-b-0 pb-2.5 lg:pb-0 min-h-[32px]">
              <Search className="w-[18px] h-[18px] text-[#222222]/75 shrink-0" aria-hidden="true" />
              <input
                id="hero-search-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === "AI"
                    ? "Ask AI: 3 BHK in Gurgaon under 5 Cr with high ROI..."
                    : "Search by location, project, builder, PIN code, or ask AI..."
                }
                className="w-full min-w-0 bg-transparent text-[13px] lg:text-[14px] leading-[1.45] text-[#222222] placeholder:text-[#222222]/55 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Voice search"
                className="text-[#222222]/65 hover:text-[#e51a4b] transition-colors shrink-0 cursor-pointer"
              >
                <Mic className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>
          <div className="hidden lg:block w-px h-12 bg-[#dddddd] mr-7 shrink-0" aria-hidden="true" />
          <button
            type="submit"
            className="w-full lg:w-auto shrink-0 bg-[#e51a4b] hover:bg-[#c81540] text-white font-medium text-base lg:text-[19px] px-8 lg:px-10 py-4 rounded-[8px] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
          >
            Browse Properties
          </button>
        </div>

        {submittedNotice && (
          <p className="mt-3 text-xs text-[#e51a4b] font-medium" role="status">
            {submittedNotice}
          </p>
        )}
      </form>
    </div>
  );
}
