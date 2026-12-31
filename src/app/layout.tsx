import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  title: {
    default: "RateIt — Discover. Review. Rate.",
    template: "%s | RateIt",
  },
  description:
    "Discover amazing projects, explore innovative tools, and share honest reviews. The community-driven platform for discovering what's worth your time.",
  applicationName: "RateIt",
  keywords: [
    "RateIt",
    "project discovery",
    "project reviews",
    "software reviews",
    "developer tools",
    "AI projects",
    "community ratings",
  ],
  openGraph: {
    type: "website",
    siteName: "RateIt",
    title: "RateIt — Discover. Review. Rate.",
    description:
      "Discover projects, share honest reviews, and find tools worth using.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RateIt — Discover. Review. Rate.",
    description:
      "Discover projects, share honest reviews, and find tools worth using.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}