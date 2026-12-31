import Link from "next/link";

const footerLinks = {
  Platform: [
    { name: "Explore Projects", href: "/explore" },
    { name: "Categories", href: "/categories" },
    { name: "Latest Reviews", href: "/reviews" },
    { name: "Submit a Project", href: "/submit-project" },
  ],
  Community: [
    { name: "Guidelines", href: "/guidelines" },
    { name: "Leaderboard", href: "/leaderboard" },
    { name: "Discussions", href: "/discussions" },
    { name: "Contact Us", href: "/contact" },
  ],
  Information: [
    { name: "About RateIt", href: "/about" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Help Center", href: "/help" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b13] px-6 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 text-xl font-black text-white">
                R
              </div>

              <span className="text-2xl font-bold text-white">
                Rate<span className="text-purple-400">It</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-zinc-400">
              Discover amazing projects, share honest reviews, and
              help others find tools worth their time.
            </p>

            <p className="mt-5 text-sm font-medium text-zinc-500">
              Discover. Review. Rate.
            </p>
          </div>

          {/* Footer navigation */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
                {heading}
              </h3>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 transition hover:text-purple-400"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-center">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} RateIt. All rights reserved.
          </p>

          <p className="text-sm text-zinc-500">
            Built for creators and curious minds.
          </p>
        </div>
      </div>
    </footer>
  );
}