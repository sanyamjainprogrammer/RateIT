import Link from "next/link";

type ProjectCardProps = {
  name: string;
  slug: string;
  description: string;
  category: string;
  rating: number;
  reviewCount: number;
  tags: string[];
};

export default function ProjectCard({
  name,
  slug,
  description,
  category,
  rating,
  reviewCount,
  tags,
}: ProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-[#11111b] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-[#151522]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 text-xl font-bold text-white">
          {name.charAt(0)}
        </div>

        <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
          {category}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-white transition group-hover:text-purple-300">
        {name}
      </h3>

      <p className="mt-3 min-h-16 text-sm leading-7 text-zinc-400">
        {description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
        <div>
          <span className="font-semibold text-yellow-400">
            ★ {rating.toFixed(1)}
          </span>
          <span className="ml-2 text-xs text-zinc-500">
            ({reviewCount} reviews)
          </span>
        </div>

        <Link
          href={`/p/${slug}`}
          className="text-sm font-semibold text-purple-400 transition hover:text-purple-300"
        >
          View Project →
        </Link>
      </div>
    </article>
  );
}