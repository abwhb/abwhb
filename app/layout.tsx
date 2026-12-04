import type { Metadata, Viewport } from "next";
import { Permanent_Marker, Kalam } from "next/font/google";
import { ME } from "@/content";
import { SEO, SITE_URL } from "@/lib/site";
import "./globals.css";

const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker", display: "swap" });
const hand = Kalam({ weight: ["300", "400", "700"], subsets: ["latin"], variable: "--font-hand", display: "swap" });

// The share image (opengraph-image.jpg / twitter-image.jpg) and icons are picked up from files in app/.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SEO.title, template: `%s · ${SEO.siteName}` },
  description: SEO.description,
  applicationName: SEO.siteName,
  keywords: SEO.keywords,
  authors: [{ name: ME.name, url: ME.linkedin }],
  creator: ME.name,
  publisher: ME.name,
  category: "technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SEO.siteName,
    title: SEO.shareTitle,
    description: SEO.shareDescription,
    locale: "en_US",
    firstName: ME.name,
    username: ME.handle.replace(/^@/, ""),
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.shareTitle,
    description: SEO.shareDescription,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#2e2823", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marker.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
