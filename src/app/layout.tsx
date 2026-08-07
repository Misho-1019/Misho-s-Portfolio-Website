import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { UXProviders } from "@/components/ui/UXProviders";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Misho Todorov | Full-Stack Web Developer",
  description:
    "Full-stack web developer and AI automation specialist in Sofia, Bulgaria. I build fast, modern web applications and intelligent AI-powered systems for growing businesses — available worldwide.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Misho Todorov",
    title: "Misho Todorov | Full-Stack Web Developer",
    description:
      "Building modern web applications and AI-powered automation systems. Available globally.",
    images: [
      {
        url: "/profile.jpg",
        width: 2016,
        height: 1509,
        alt: "Misho Todorov",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Misho Todorov | Full-Stack Web Developer",
    description:
      "Building modern web applications and AI-powered automation systems.",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* suppressHydrationWarning: browser extensions inject attributes (e.g.
          data-smart-converter-loaded) into <body> before hydration, which is
          a benign, documented cause of hydration mismatches. */}
      <body className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
        <UXProviders>{children}</UXProviders>
      </body>
    </html>
  );
}
