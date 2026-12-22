"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  FEATURED_PROJECTS,
  PROJECT_FILTERS,
  type ProjectCard,
} from "@/data/homepage";

const CITIES = ["Gurgaon", "Noida", "Pune", "Mumbai", "Bangalore"];

export function FeaturedProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState<string>("Newest");
  const [selectedCity, setSelectedCity] = useState<string>("Gurgaon");

  const filteredProjects: ProjectCard[] =
    activeFilter === "Newest"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(activeFilter));

  const displayProjects =
    filteredProjects.length > 0 ? filteredProjects : FEATURED_PROJECTS;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-[15px] font-medium text-[#e51a4b]">
            Feature Projects
          </span>

          <div className="inline-flex items-center gap-1.5 flex-wrap">
            <h2 className="text-[22px] sm:text-[26px] font-medium text-[#070a0f] tracking-[-0.01em]">
              Featured Project in
            </h2>
            <label htmlFor="featured-city-select" className="sr-only">
              Select city
            </label>
            <div className="relative inline-flex items-center">
              <select
                id="featured-city-select"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="appearance-none bg-transparent pr-7 text-[22px] sm:text-[26px] font-medium text-[#070a0f] focus:outline-none cursor-pointer"
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-5 h-5 text-[#070a0f] pointer-events-none absolute right-0"
                aria-hidden="true"
              />
            </div>
          </div>

          <p className="font-inter text-[12px] font-medium text-[#a7a7a7]">
            Curated opportunities matching your search.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-2 rounded-[4px] font-inter text-[11px] sm:text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#e51a4b] text-white border border-[#e51a4b]"
                    : "bg-white text-[#111111] border border-[#ebeded] hover:border-[#e51a4b] hover:text-[#e51a4b]"
                }`}
              >
                {filter}
              </button>
            );
          })}

          <Link
            href="#explore-markets"
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#e51a4b] hover:opacity-80 transition-opacity whitespace-nowrap ml-1"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayProjects.map((project, index) => {
          const isHighlighted = project.featuredAction || index === 0;
          return (
            <article
              key={project.id}
              className="group bg-white rounded-[10px] overflow-hidden shadow-figma-cards flex flex-col border border-[#ebeded]/70 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-[156px] sm:h-[144px] w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/80 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-2.5 left-3 rounded-[5px] bg-white px-3 py-1 font-inter text-[10px] font-medium text-[#4d402d] shadow-xs">
                  {project.tag}
                </span>
                <div className="absolute bottom-0 left-3 bg-white rounded-t-[4px] px-2 py-1 flex items-center justify-center h-[24px] min-w-[48px] shadow-xs">
                  <Image
                    src={project.developerLogo}
                    alt={project.developerName}
                    width={40}
                    height={18}
                    className="h-[15px] w-auto object-contain"
                  />
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1 gap-2">
                <div>
                  <h3 className="text-[16px] font-medium text-[#222222] leading-[1.35]">
                    {project.title}
                  </h3>
                  <p className="text-[12px] font-medium text-[#a0a1a1] mt-0.5">
                    {project.location}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5 mt-1">
                  <span className="font-inter text-[16px] font-semibold text-[#222222]">
                    {project.price}
                  </span>
                  <span className="font-inter text-[12px] font-medium text-[#a0a1a1]">
                    Onwards
                  </span>
                </div>

                <p className="font-inter text-[10px] font-medium text-[#a0a1a1]">
                  {project.config}
                </p>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="font-inter text-[10px] font-medium text-[#a0a1a1]">
                    {project.possession}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[9px] font-medium text-[#198838] whitespace-nowrap ${
                      project.scoreVariant === "filled"
                        ? "bg-[#f3f3df]"
                        : "border border-[#198838] bg-white"
                    }`}
                  >
                    Increment Score : {project.score}
                  </span>
                </div>

                <Link
                  href="#faq"
                  className={`mt-auto pt-2 w-full inline-flex items-center justify-between rounded-[4px] px-3.5 py-2 text-[11px] font-medium text-white transition-colors ${
                    isHighlighted
                      ? "bg-[#e51a4b] hover:bg-[#c81540]"
                      : "bg-[#9c9c9c] hover:bg-[#e51a4b]"
                  }`}
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
