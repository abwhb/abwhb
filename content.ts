// Everything you'd want to edit lives here.

export const ME = {
  name: "Abdul",
  handle: "@ab_whb",
  email: "init@abwhb.com",
  instagram: "https://instagram.com/ab_whb",
  linkedin: "https://www.linkedin.com/in/abwhb/",
  site: "https://bigosoft.us",
  siteLabel: "bigosoft.us",
  // The one-liner under your name. Swap for any option from the thread.
  positioning: ["Engineer. Marketer.", "Curious about everything."],
  intro: "This is my notebook. What I know, what I'm figuring out, and the things I've built.",
  since: ["building for the web since 2014", "co-founder & CTO @ Big O Soft", "based in Istanbul"],
};

export const HELP = [
  { icon: "code", title: "Messy problem → production software", text: "Ecommerce platforms, CRMs, ERPs and custom systems that stay stable under real traffic. Something you can run a business on, not just a demo." },
  { icon: "tool", title: "Tools & internal systems", text: "The dashboards, automations and internal tools that save a team hours every week, and still hold up when the team doubles." },
  { icon: "agent", title: "Skills for AI agents", text: "I turn how your team actually works into skills AI agents can use: running ads, reporting, content, ops." },
  { icon: "megaphone", title: "Engineering ↔ marketing", text: "I speak both languages, so product, growth and content stop getting lost in the handoff." },
  { icon: "cube", title: "UI, motion & 3D", text: "Interfaces, animations and 3D work that make people stop scrolling." },
] as const;

export const STEPS = [
  { n: "1", t: "Understand the real issue", s: "Not the symptom. I ask annoying questions until the actual problem shows up." },
  { n: "2", t: "Design for scale", s: "Sketch the system so it still works at 10× the users, data and team." },
  { n: "3", t: "Pick the starting point", s: "The smallest piece that proves it works, so we learn fast." },
  { n: "4", t: "Ship production-ready", s: "Tested, monitored, documented. Software people rely on, not a prototype." },
];

// Your work. Add images to /public/work and set `img`.
export const WORK = [
  { kind: "3d", title: "Work", note: "projects, tools & experiments. more coming soon", href: "", tilt: -3, tape: "yellow" },
  { kind: "reels", title: "Notebook Reels", note: "AI, code & marketing, one page at a time", href: "https://instagram.com/ab_whb", tilt: 2.5, tape: "blue" },
  { kind: "bigosoft", title: "Bigosoft", note: "my company: 20+ engineers building for clients worldwide", href: "https://bigosoft.us", tilt: -1.5, tape: "pink" },
  { kind: "agents", title: "AI agent skills", note: "ad management & more, write-up coming", href: "", tilt: 3, tape: "green" },
] as const;

// Where I've been (from LinkedIn). Newest first.
export const TIMELINE = [
  { when: "2021 → now", role: "Co-founder & CTO", where: "Big O Soft", what: "Leading 20+ engineers building ecommerce, CRM, ERP and custom systems for clients around the world." },
  { when: "2025", role: "Senior Technical Team Lead", where: "OYA Play · Dubai", what: "Architecture, code quality and team growth for gaming and entertainment products." },
  { when: "2021", role: "Senior Software Engineer", where: "Passes · USA", what: "Built the React / Next.js frontend for the MVP: chat, news feed and more." },
  { when: "2020", role: "Software Engineer", where: "MK Analytics · USA", what: "Dashboards on Neo4j, backend fixes and AWS deployment." },
  { when: "2020", role: "Software Engineer", where: "Whoglo · Istanbul", what: "Core team on an ecommerce platform for small retailers, from zero to beta." },
  { when: "2014 → 2019", role: "Web developer", where: "Freelance · London", what: "Websites and online stores for clients across different industries." },
];

// Little wins to brag about (from LinkedIn).
export const WINS = [
  { big: "100+", small: "businesses use a point-of-sale system I led", color: "yellow", tilt: -3 },
  { big: "70%", small: "faster deploys after setting up CI/CD", color: "pink", tilt: 2 },
  { big: "95%+", small: "engineer retention on my team", color: "blue", tilt: -1.5 },
];
