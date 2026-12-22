import { FeaturedProjectsGrid } from "./FeaturedProjectsGrid";

export function FeaturedProjects() {
  return (
    <section
      id="featured-projects"
      className="w-full bg-white py-16 sm:py-20 lg:py-[100px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        <FeaturedProjectsGrid />
      </div>
    </section>
  );
}
