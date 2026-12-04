/**
 * The notebook's sections, in page order. A section's position sets its note number
 * ("note 03") and its place in the index tabs. Add a section here first, then build it
 * in components/sections/.
 */
export const SECTIONS = [
  { id: "hi", label: "first page", tab: "hi", color: "#ffde3c" },
  { id: "me", label: "who i am", tab: "who", color: "#f7a8a0" },
  { id: "help", label: "what i help with", tab: "help", color: "#9fd3a8" },
  { id: "how", label: "how i think", tab: "how", color: "#a9c1f2" },
  { id: "ai", label: "why now", tab: "ai", color: "#f9c98a" },
  { id: "work", label: "things i've made", tab: "work", color: "#d6b4ef" },
  { id: "thoughts", label: "the daily log", tab: "thoughts", color: "#9edfd6", page: "/thoughts" },
  { id: "say-hi", label: "say hi", tab: "say hi", color: "#ffde3c" },
] as const satisfies readonly { id: string; label: string; tab: string; color: string; page?: string }[];

export type SectionId = (typeof SECTIONS)[number]["id"];

/** The note number and label for a section, ready for <NoteHead {...note("help")} />. */
export function note(id: SectionId) {
  const i = SECTIONS.findIndex((s) => s.id === id);
  return { n: String(i).padStart(2, "0"), label: SECTIONS[i].label };
}
