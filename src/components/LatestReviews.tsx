import Link from "next/link";

const reviews = [
  {
    project: "StudyOS",
    slug: "studyos",
    reviewer: "Alex Morgan",
    rating: 5,
    title: "A useful platform for staying organized",
    comment:
      "The combination of notes, assignments, and timetables makes managing study tasks much easier.",
    date: "Recently",
  },
  {
    project: "Vex-Coder-7B",
    slug: "vex-coder-7b",
    reviewer: "DevExplorer",
    rating: 5,
    title: "An interesting AI coding project",
    comment:
      "A project worth exploring. I'm interested in seeing how it develops and what the community thinks.",
    date: "Recently",
  },
  {
    project: "UnifyID",
    slug: "unifyid",
    reviewer: "CodeBuilder",
    rating: 4,
    title: "Interesting identity system",
    comment:
      "The idea of connecting different identity types through one system is interesting.",
    date: "Recently",
  },
];

export default function LatestReviews() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Community feedback
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Latest Reviews
            </h2>

            <p className="mt-3 text-zinc-400">
              Discover what people are saying about projects.
            </p>
          </div>

          <Link
            href="/reviews"
            className="text-sm font-semibold text-purple-400 transition hover:text-purple-300"
          >
            View all reviews →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={`${review.slug}-${index}`}
              className="rounded-2xl border border-white/10 bg-[#11111b] p-6 transition hover:border-purple-500/30"
            >
              <div className="flex items-center justify-between gap-3">
                <Link
                  href={`/p/${review.slug}`}
                  className="text-sm font-semibold text-purple-300 hover:text-purple-200"
                >
                  {review.project}
                </Link>

                <span className="text-xs text-zinc-500">
                  {review.date}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-1 text-yellow-400">
                {Array.from({ length: 5 }, (_, i) => (
                  <span
                    key={i}
                    className={i < review.rating ? "" : "text-zinc-700"}
                  >
                    ★
                  </span>
                ))}

                <span className="ml-2 text-xs text-zinc-500">
                  {review.rating}/5
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-white">
                {review.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                {review.comment}
              </p>

              <div className="mt-6 border-t border-white/10 pt-4">
                <span className="text-sm text-zinc-500">
                  Reviewed by{" "}
                  <span className="font-medium text-zinc-300">
                    {review.reviewer}
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}