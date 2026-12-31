"use client";

import Image from "next/image";
import Link from "next/link";
import { useUser, UserButton } from "@clerk/nextjs";

const stats = [
  { label: "My Projects", value: "0", icon: "◇", color: "text-violet-400" },
  { label: "My Reviews", value: "0", icon: "☆", color: "text-cyan-400" },
  { label: "Helpful Votes", value: "0", icon: "↑", color: "text-emerald-400" },
];

export default function DashboardPage() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090f] text-zinc-400">
        Loading your dashboard...
      </main>
    );
  }

  if (!isSignedIn || !user) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090f] px-5 text-center">
        <h1 className="text-3xl font-bold text-white">Sign in required</h1>
        <p className="mt-3 text-zinc-400">
          Please sign in to access your RateIt dashboard.
        </p>
        <Link
          href="/sign-in"
          className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-500"
        >
          Sign in
        </Link>
      </main>
    );
  }

  const displayName =
    user.fullName || user.username || user.firstName || "User";

  return (
    <main className="min-h-screen bg-[#09090f] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Dashboard Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              Your workspace
            </p>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Welcome back, {displayName}!
            </h1>
            <p className="mt-3 text-zinc-400">
              Manage your projects, reviews and RateIt activity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
            >
              Visit RateIt
            </Link>

            <UserButton />
          </div>
        </header>

        {/* Profile Card */}
        <section className="mb-8 rounded-2xl border border-white/[0.08] bg-[#11111b] p-6">
          <div className="flex flex-wrap items-center gap-5">
            <Image
              src={user.imageUrl}
              alt="Your profile"
              width={64}
              height={64}
              unoptimized
              className="h-16 w-16 rounded-2xl border border-white/10 object-cover"
            />

            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold">{displayName}</h2>
              <p className="mt-1 break-all text-sm text-zinc-400">
                {user.primaryEmailAddress?.emailAddress}
              </p>
              <p className="mt-2 text-xs text-zinc-500">
                Member since{" "}
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "Recently"}
              </p>
            </div>

            <Link
              href="/user-profile"
              className="rounded-xl border border-violet-400/20 px-4 py-2.5 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/10"
            >
              View profile
            </Link>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.08] bg-[#11111b] p-6 transition hover:border-violet-400/30"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-400">{stat.label}</p>
                <span className={`text-2xl ${stat.color}`}>
                  {stat.icon}
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold">{stat.value}</p>
            </div>
          ))}
        </section>

        {/* Dashboard Sections */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* My Projects */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#11111b] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">My Projects</h2>
              <Link
                href="/projects/create"
                className="text-sm font-semibold text-violet-400 hover:text-violet-300"
              >
                + Add project
              </Link>
            </div>

            <div className="py-12 text-center">
              <div className="text-4xl text-zinc-600">◇</div>
              <h3 className="mt-4 font-semibold text-white">
                Your projects will appear here
              </h3>
              <p className="mt-2 text-sm text-zinc-500">
                Publish your first project on RateIt.
              </p>
            </div>
          </div>

          {/* My Reviews */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#11111b] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">My Reviews</h2>
              <Link
                href="/reviews"
                className="text-sm font-semibold text-violet-400 hover:text-violet-300"
              >
                Explore reviews
              </Link>
            </div>

            <div className="py-12 text-center">
              <div className="text-4xl text-zinc-600">☆</div>
              <h3 className="mt-4 font-semibold text-white">
                No reviews yet
              </h3>
              <p className="mt-2 text-sm text-zinc-500">
                Share your experience with the community.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="mt-8 rounded-2xl border border-white/[0.08] bg-[#11111b] p-6">
          <h2 className="text-lg font-bold">Quick Links</h2>

          <div className="mt-5 flex flex-wrap gap-3">
            {[
              { label: "Explore Projects", href: "/explore" },
              { label: "Write a Review", href: "/reviews" },
              { label: "Browse Categories", href: "/categories" },
              { label: "Account Settings", href: "/sign-in" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:border-violet-400/40 hover:bg-violet-500/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}