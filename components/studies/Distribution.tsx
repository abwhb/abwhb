"use client";
import { useEffect, useRef, useState } from "react";
import { ME } from "@/content/profile";
import { SITE_URL } from "@/lib/site";

type EventName = "study_example_open" | "study_end_view" | "study_share_click" | "study_contact_click" | "study_follow_click" | "study_card_click";

/** Use the site's existing Google tag. These values are fixed by us, never taken from a visitor. */
function track(event: EventName, study: string, method?: string) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", event, { study_slug: study, ...(method ? { method } : {}) });
}

/** Fold-out examples work without JS. Report only the first open per branch and first time the end comes into view. */
export function ReadingSignals({ slug }: { slug: string }) {
  const marker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = marker.current;
    if (!el) return;
    const options = el.closest("article")?.querySelectorAll("details") ?? [];
    const cleanup = Array.from(options, (option, i) => {
      const open = () => {
        if (!option.open) return;
        track("study_example_open", slug, "example_" + (i + 1));
        option.removeEventListener("toggle", open);
      };
      option.addEventListener("toggle", open);
      return () => option.removeEventListener("toggle", open);
    });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      track("study_end_view", slug);
      observer.disconnect();
    });
    observer.observe(el);
    return () => { cleanup.forEach(fn => fn()); observer.disconnect(); };
  }, [slug]);
  return <div ref={marker} aria-hidden="true" />;
}

export function FollowStudies({ slug = "index" }: { slug?: string }) {
  return <a href="/case-studies/feed.xml" type="application/rss+xml"
    onClick={() => track("study_follow_click", slug, "rss")}>follow via RSS ↗</a>;
}

/** A reader opens a composer, downloads a card or copies a tagged link. No automatic posting. */
export function PassAlong({ slug, title, topic }: { slug: string; title: string; topic: string }) {
  const [message, setMessage] = useState("");
  const [canCopy, setCanCopy] = useState(false);
  useEffect(() => { setCanCopy(!!navigator.clipboard?.writeText); }, []);
  const path = "/case-studies/" + slug;
  const url = (source: string) => SITE_URL + path + "?" + new URLSearchParams({
    utm_source: source, utm_medium: source === "copy" ? "referral" : "social", utm_campaign: "case_studies", utm_content: slug + "_share",
  });
  const links = [
    ["LinkedIn", "linkedin", "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url("linkedin"))],
    ["X", "x", "https://x.com/intent/post?" + new URLSearchParams({ text: title, url: url("x"), via: ME.xHandle.slice(1) })],
  ];
  async function copy() {
    try {
      await navigator.clipboard.writeText(url("copy"));
      setMessage("Link copied.");
      track("study_share_click", slug, "copy");
    } catch { setMessage("Copy the address from your browser."); }
  }
  return (
    <div className="case-actions">
      <a href={`mailto:${ME.email}?subject=${encodeURIComponent("About " + topic)}`} onClick={() => track("study_contact_click", slug, "email")}>write to Abdul ↗</a>
      <div className="case-pass">
        <b>pass it on</b>
        {links.map(([label, method, href]) => <a key={method} href={href} target="_blank" rel="noreferrer"
          onClick={() => track("study_share_click", slug, method)}>{label} ↗</a>)}
        {canCopy && <button type="button" onClick={copy}>copy link</button>}
        <a href={path + "/card.png"} download={slug + "-card.png"} onClick={() => track("study_card_click", slug, "png")}>save card ↓</a>
      </div>
      <span className="case-status" role="status">{message}</span>
    </div>
  );
}
