import type { ReactNode } from "react";
import { SECTIONS, type SectionId } from "@/content/sections";
import { Rings } from "./Rings";
import { Tabs, type Tab } from "./Tabs";

/**
 * The open notebook: desk, paper, rings and index tabs. Every page is wrapped in one.
 * On the home page (no `active`) tabs scroll to their section; on other pages they link home,
 * and the page's own tab is marked.
 */
export function Book({ children, active, before }: { children: ReactNode; active?: SectionId; before?: ReactNode }) {
  const tabs: Tab[] = SECTIONS.map((s) => {
    const page = "page" in s ? s.page : undefined;
    const href = active ? (s.id === active ? "#top" : page ?? `/#${s.id}`) : page;
    return { id: s.id, label: s.tab, color: s.color, ...(href ? { href } : {}) };
  });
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
