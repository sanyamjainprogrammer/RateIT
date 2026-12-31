import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-28 sm:py-36">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0b_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      <div className="mx-auto max-w-5xl text-center">
        {/* Announcement */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          Discover something worth sharing
        </div>

        {/* Main heading */}
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Discover projects.
          <br />
          <span className="gradient-text">Share your opinion.</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          Explore innovative projects, discover useful tools, and share
          honest reviews. RateIt brings creators and communities together
          to discover what is worth their time.
        </p>

        {/* Action buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/explore"
            className="rounded-xl bg-purple-600 px-8 py-4 font-semibold text-white transition hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-500/20"
          >
            Explore Projects →
          </Link>

          <Link
            href="/submit-project"
            className="rounded-xl border border-white/15 bg-white/5 px-8 py-4 font-semibold text-white transition hover:border-purple-400/50 hover:bg-white/10"
          >
            Submit a Project
          </Link>
        </div>

        {/* Trust message */}
        <p className="mt-8 text-sm text-zinc-500">
          Built for creators, developers, and curious minds.
        </p>
      </div>
    </section>
  );
}