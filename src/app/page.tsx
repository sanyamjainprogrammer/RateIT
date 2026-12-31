import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProject from "@/components/FeaturedProject";
import ProjectCard from "@/components/ProjectCard";
import Categories from "@/components/Categories";
import LatestReviews from "@/components/LatestReviews";
import Footer from "@/components/Footer";

const projects = [
  {
    name: "StudyOS",
    slug: "studyos",
    description:
      "An all-in-one study management platform for organizing notes, assignments, timetables, and exams.",
    category: "Productivity",
    rating: 4.8,
    reviewCount: 124,
    tags: ["Education", "Productivity", "Students"],
  },
  {
    name: "Vex-Coder-7B",
    slug: "vex-coder-7b",
    description:
      "Explore this featured AI coding project and discover what the community thinks about it.",
    category: "AI & Machine Learning",
    rating: 4.9,
    reviewCount: 86,
    tags: ["AI", "Coding", "LLM"],
  },
  {
    name: "UnifyID",
    slug: "unifyid",
    description:
      "A universal identity system designed to connect users, developers, and organizations.",
    category: "Developer Tools",
    rating: 4.7,
    reviewCount: 53,
    tags: ["Identity", "Authentication", "Security"],
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero section */}
        <Hero />

        {/* Permanent flagship project */}
        <FeaturedProject />

        {/* Project discovery section */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-400">
                  Discover
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                  Explore Projects
                </h2>

                <p className="mt-3 text-zinc-400">
                  Find interesting projects worth discovering.
                </p>
              </div>

              <a
                href="/explore"
                className="text-sm font-semibold text-purple-400 transition hover:text-purple-300"
              >
                View all projects →
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} {...project} />
              ))}
            </div>
          </div>
        </section>

        {/* Categories section */}
        <Categories />

        {/* Latest community reviews */}
        <LatestReviews />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}