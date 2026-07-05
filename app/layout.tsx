import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RiO AI | Intelligent Productivity System",
    template: "%s | RiO AI",
  },
  description:
    "RiO AI helps you build better habits, track progress, and stay consistent with an intelligent productivity system designed for focus and growth.",
  keywords: [
    "RiO AI",
    "productivity app",
    "habit tracker",
    "goal tracking",
    "AI productivity",
    "focus planner",
  ],
  authors: [{ name: "RiO AI" }],
  creator: "RiO AI",
  publisher: "RiO AI",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "RiO AI | Intelligent Productivity System",
    description:
      "Build better habits, track your progress, and stay consistent with RiO AI.",
    type: "website",
    locale: "en_US",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "RiO AI | Intelligent Productivity System",
    description:
      "Build better habits, track your progress, and stay consistent with RiO AI.",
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
