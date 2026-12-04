import type { Metadata, Viewport } from "next";
import { Permanent_Marker, Kalam } from "next/font/google";
import "./globals.css";

const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker", display: "swap" });
const hand = Kalam({ weight: ["300", "400", "700"], subsets: ["latin"], variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  title: "Abdul's notebook · engineer, marketer, curious about everything",
  description: "Software engineer, marketer and builder. I turn messy problems into production software and team know-how into skills for AI agents.",
  openGraph: { title: "Abdul's notebook", description: "Engineer. Marketer. Curious about everything.", images: ["/me.jpg"] },
};
export const viewport: Viewport = { themeColor: "#2e2823" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marker.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
