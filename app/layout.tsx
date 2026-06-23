import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { DynamicCursorFollower } from "@/components/DynamicCursorFollower";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const siteTitle = "Ali Bakhshandeh Ardestani | Sr. Front-end Engineer";
const siteDescription =
  "Personal CV and portfolio for Ali Bakhshandeh Ardestani, a senior front-end engineer in Tehran building React, Next.js, TypeScript, PWA, design system, dashboard, and high-performance web products.";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Ali Bakhshandeh Ardestani",
  },
  description: siteDescription,
  applicationName: "Ali Bakhshandeh Ardestani Portfolio",
  authors: [{ name: "Ali Bakhshandeh Ardestani", url: siteUrl }],
  creator: "Ali Bakhshandeh Ardestani",
  publisher: "Ali Bakhshandeh Ardestani",
  category: "technology",
  keywords: [
    "Ali Bakhshandeh Ardestani",
    "Front-end Engineer",
    "Senior Front-end Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "JavaScript",
    "PWA",
    "Design System",
    "Web Vitals",
    "Lighthouse",
    "Tehran Frontend Engineer",
    "Frontend Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: "Ali Bakhshandeh Ardestani Portfolio",
    title: siteTitle,
    description: siteDescription,
    firstName: "Ali",
    lastName: "Bakhshandeh Ardestani",
    username: "ali-bakhshandeh-ardestani",
    images: [
      {
        url: "/images/profile-red.png",
        width: 976,
        height: 1088,
        alt: "Ali Bakhshandeh Ardestani red-lit portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/profile-red.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${mono.variable}`}>
        <DynamicCursorFollower />
        {children}
      </body>
    </html>
  );
}
