"use client";
import { useEffect, useState } from "react";

export type Tab = { id: string; label: string; color: string };

/** Coloured index tabs sticking out of the notebook's edge. */
export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    tabs.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [tabs]);
  return (
    <div className="tabs-rail"><nav className="tabs" aria-label="Notebook sections">
      {tabs.map((t) => (
        <a key={t.id} href={`#${t.id}`} className={`tab ${active === t.id ? "on" : ""}`} style={{ ["--tab" as string]: t.color }}>
          {t.label}
        </a>
      ))}
    </nav></div>
  );
}
