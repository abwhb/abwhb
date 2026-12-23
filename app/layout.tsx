import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Permanent_Marker, Kalam } from "next/font/google";
import { ME } from "@/content/profile";
import { GTM_ID, SEO, SITE_URL, X_CARD } from "@/lib/site";
import { AgentTools } from "@/components/seo/AgentTools";
import { AGENT_SEARCH } from "@/lib/agents";
import { getThoughts, titleOf } from "@/lib/thoughts";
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
  alternates: { canonical: "/", types: { "text/markdown": "/index.md", "application/rss+xml": "/case-studies/feed.xml" } },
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
    ...X_CARD,
    card: "summary_large_image",
    title: SEO.shareTitle,
    description: SEO.shareDescription,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

// What the WebMCP tools (components/seo/AgentTools) can hand to an agent in the browser.
const AGENT_POSTS = () => getThoughts().map((t) => ({ slug: t.slug, title: titleOf(t), date: t.date, description: t.description }));
const AGENT_CONTACT = { email: ME.email, linkedin: ME.linkedin, x: ME.x, company: ME.site, website: SITE_URL };

export const viewport: Viewport = { themeColor: "#2e2823", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marker.variable} ${hand.variable}`}>
      <head>
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" type="application/ai-catalog+json" />
        <link rel="ard" href="/.well-known/ard.json" type="application/json" />
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <link rel="mcp-server-card" href="/mcp/server-card" type="application/mcp-server-card+json" />
        {/* Search for Agents: where agents can search the site instead of crawling it */}
        {Object.entries(AGENT_SEARCH).map(([k, v]) => <meta key={k} name={`agent:${k}`} content={v} />)}
      </head>
      <body>
        <AgentTools posts={AGENT_POSTS()} contact={AGENT_CONTACT} />
        {GTM_ID && (
          <>
            {/* Google Tag Manager */}
            <Script id="gtm-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
            </Script>
            <Script id="gtm" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
            </noscript>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
