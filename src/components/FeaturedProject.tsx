import Link from "next/link";

export default function FeaturedProject() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-purple-400" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
            Featured Project
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-[#11111b] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]" />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                ⭐ RateIt Flagship Project
              </span>

              <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
                Vex-Coder-7B
              </h2>

              <p className="mt-5 leading-8 text-zinc-400">
                Discover Vex-Coder-7B, our flagship featured project.
                Explore its details, share your experience, and help
                others discover what it offers.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/p/vex-coder-7b"
                  className="rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
                >
                  Explore Project →
                </Link>

                <Link
                  href="/p/vex-coder-7b/reviews"
                  className="rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"
                >
                  Read Reviews
                </Link>
              </div>
            </div>

            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-purple-600/20 via-[#171725] to-cyan-500/10">
              <div className="text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl border border-purple-400/30 bg-purple-500/20 text-5xl font-black text-white shadow-2xl shadow-purple-500/20">
                  V
                </div>
                <p className="mt-5 text-lg font-bold text-white">
                  Vex-Coder-7B
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  Featured on RateIt
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}