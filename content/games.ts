// Games Abdul made. The words here feed the game's page, its Markdown copy for AI agents,
// llms.txt, the sitemap and the schema.org data. The game itself lives in lib/whack/game.ts.

export const WHACK = {
  slug: "whack-your-ai-agent",
  path: "/play/whack-your-ai-agent",
  title: "Whack Your AI Agent",
  subtitle: "Road to $100K",
  released: "2026-12-11",
  // the thought that announced it, linked from the game's page (content/thoughts/<post>.md)
  post: "2026-12-11-whack-your-ai-agent",
  // ~155 characters: the snippet in Google and link previews
  description:
    "A free hand-drawn browser game: your AI agent burns tokens every second. Whack it to ship products and reach $100K before the token bill makes you broke.",
  intro: "Your AI agent burns tokens every second. Whack it and it ships products that make money. Stop, and it starts refactoring everything.",
  howTo: [
    "Click the agent to whack it. Every whack ships a product and makes money.",
    "Pick up bigger tools in the room as you earn, or press 1 to 6. Space whacks too.",
    "Grab investor checks and energy drinks. Squash bugs before they hit prod.",
    "The more you make, the more it burns. Hit $100K before you hit $0.",
    "Mute it with the speaker button at the top, or press M.",
  ],
  tools: [
    { name: "Keyboard", unlock: "from the start" },
    { name: "Rubber duck", unlock: "at $800 earned" },
    { name: "Cold brew", unlock: "at $4K earned" },
    { name: "The Docs", unlock: "at $12K earned" },
    { name: "Force push", unlock: "at $30K earned" },
    { name: "Token bill", unlock: "at $55K earned" },
  ],
  credits: "Music and sound effects made with ElevenLabs. Card art made with Nano Banana Pro (Gemini 3 Pro Image). Everything else is drawn in code on a canvas.",
  keywords: ["browser game", "clicker game", "AI agent", "AI coding agent", "token costs", "vibe coding", "indie hacker", "startup"],
  // card art in public/games/whack/ (1100×614)
  art: { src: "/games/whack/intro.webp", width: 1100, height: 614, alt: "The founder swings a giant mallet at the AI agent and money flies out" },
};
