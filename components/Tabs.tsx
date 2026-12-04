"use client";
import { useEffect, useState } from "react";

export type Tab = { id: string; label: string; color: string; href?: string };

/** Coloured index tabs sticking out of the notebook's edge. Tabs without an href scroll to #id on this page. */
export function Tabs({ tabs, active: fixed }: { tabs: Tab[]; active?: string }) {
  const [active, setActive] = useState(fixed ?? tabs[0].id);
  useEffect(() => {
    if (fixed) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    tabs.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [tabs, fixed]);
  return (
    <div className="tabs-rail"><nav className="tabs" aria-label="Notebook sections">
      {tabs.map((t) => (
        <a key={t.id} href={t.href ?? `#${t.id}`} className={`tab ${active === t.id ? "on" : ""}`} style={{ ["--tab" as string]: t.color }}
          aria-current={active === t.id ? "location" : undefined}>
          {t.label}
        </a>
      ))}
    </nav></div>
  );
}
