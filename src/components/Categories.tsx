import Link from "next/link";

const categories = [
  { name: "AI & Machine Learning", icon: "🤖", slug: "ai-machine-learning" },
  { name: "Software & Applications", icon: "💻", slug: "software" },
  { name: "Websites & Services", icon: "🌐", slug: "websites-services" },
  { name: "Developer Tools", icon: "🛠️", slug: "developer-tools" },
  { name: "Libraries & Frameworks", icon: "📦", slug: "libraries-frameworks" },
  { name: "Databases & Datasets", icon: "🗄️", slug: "databases-datasets" },
  { name: "Games", icon: "🎮", slug: "games" },
  { name: "Research & Papers", icon: "🔬", slug: "research-papers" },
  { name: "Books & Media", icon: "📚", slug: "books-media" },
  { name: "Other", icon: "✨", slug: "other" },
];

export default function Categories() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-400">
            Browse by category
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Explore Every Category
          </h2>

          <p className="mt-3 text-zinc-400">
            Find projects based on your interests.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group rounded-2xl border border-white/10 bg-[#11111b] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-purple-500/5"
            >
              <span className="text-3xl">{category.icon}</span>

              <h3 className="mt-4 text-sm font-semibold text-zinc-200 transition group-hover:text-purple-300">
                {category.name}
              </h3>

              <span className="mt-3 inline-block text-xs text-zinc-500 transition group-hover:text-purple-400">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}