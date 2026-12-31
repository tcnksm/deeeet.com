import "./global.css";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "./components/nav";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "./components/footer";
import { baseUrl } from "./sitemap";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Taichi Nakashima",
    template: "%s | Taichi Nakashima",
  },
  description: "Taichi Nakashima",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  other: {
    "Hatena::Bookmark": "nocomment",
  },
  openGraph: {
    title: "Taichi Nakashima",
    description: "Taichi Nakashima",
    url: baseUrl,
    siteName: "deeeet.com",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${baseUrl}/og?title=${encodeURIComponent(
          "Taichi Nakashima"
        )}&summary=${encodeURIComponent(
          "Software Engineer living in Tokyo, Japan. CTO Japan Business at Mercari, leading AI native transformation and global expansion team."
        )}`,
        width: 1200,
        height: 630,
        alt: "Taichi Nakashima",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Taichi Nakashima",
    description: "Taichi Nakashima",
    images: [
      `${baseUrl}/og?title=${encodeURIComponent(
        "Taichi Nakashima"
      )}&summary=${encodeURIComponent(
        "Software Engineer living in Tokyo, Japan. CTO Japan Business at Mercari, leading AI native transformation and global expansion team."
      )}`,
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const cx = (...classes) => classes.filter(Boolean).join(" ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(
        "text-black bg-white dark:text-white dark:bg-black",
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <body className="antialiased max-w-xl mx-4 mt-8 lg:mx-auto">
        <main className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0">
          <Navbar />
          {children}
          <Footer />
          <Analytics />
          <SpeedInsights />
        </main>
      </body>
    </html>
  );
}
