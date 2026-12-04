import type { ReactNode } from "react";
import { Tabs, type Tab } from "@/components/Tabs";

/** The index tabs, in page order. `page` tabs live on their own page instead of the home page. */
export const TABS: (Tab & { page?: string })[] = [
  { id: "hi", label: "hi", color: "#ffde3c" },
  { id: "me", label: "who", color: "#f7a8a0" },
  { id: "help", label: "help", color: "#9fd3a8" },
  { id: "how", label: "how", color: "#a9c1f2" },
  { id: "ai", label: "ai", color: "#f9c98a" },
  { id: "work", label: "work", color: "#d6b4ef" },
  { id: "thoughts", label: "thoughts", color: "#9edfd6", page: "/thoughts" },
  { id: "say-hi", label: "say hi", color: "#ffde3c" },
];

/** The black "note 03" chip and the grey handwritten label next to it. */
export function NoteHead({ n, label }: { n: string; label: string }) {
  return (
    <div className="note-head">
      <span className="note-n">note {n}</span>
      <span className="note-label">{label}</span>
    </div>
  );
}

/** Spiral binding down the left edge. */
export function Rings() {
  return (
    <div className="rings" aria-hidden>
      {Array.from({ length: 120 }, (_, i) => <span key={i} className="ring" />)}
    </div>
  );
}

/**
 * The open notebook: desk, paper, rings and tabs.
 * On the home page tabs scroll to sections; on other pages they link back home (or to their own page).
 */
export function Book({ children, active, before }: { children: ReactNode; active?: string; before?: ReactNode }) {
  const tabs = active
    ? TABS.map((t) => ({ ...t, href: t.id === active ? "#top" : t.page ?? `/#${t.id}` }))
    : TABS.map((t) => (t.page ? { ...t, href: t.page } : t));
  return (
    <main className="desk" id="top">
      {before}
      <div className="book">
        <Rings />
        <Tabs tabs={tabs} active={active} />
        {children}
      </div>
    </main>
  );
}
