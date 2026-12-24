// Games Abdul made. The words here feed the game's page, its Markdown copy for AI agents,
// llms.txt, the sitemap and the schema.org data. The games live in lib/whack/ and lib/chip/.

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

export const CHIP = {
  slug: "chip-drop",
  path: "/play/chip-drop",
  title: "Chip Drop",
  subtitle: "Five rooftops in 45 seconds",
  released: "2026-12-25",
  description: "Fly a little delivery drone across my miniature AI city. Drop chips on five rooftops in 45 seconds, grab speed boosts and beat your best score.",
  intro: "I built a little city for my 2026 AI reel. Then I gave you a drone and put you in charge of chip deliveries.",
  howTo: [
    "Use the arrow keys or WASD. On a phone, hold a finger in the direction you want to fly. You can steer with a mouse the same way. Let go to brake.",
    "Follow the dotted line. Hover in the green ring for a third of a second and the drone drops a chip for 100 points.",
    "Grab the yellow lightning bolts for 25 points and a burst of speed. Finish all five drops to earn another 10 points per second left.",
    "Switch to the night run for a longer route with just 30 seconds on the clock.",
    "Press P or Escape to pause. Pick practice to explore without the clock. Your best timed score stays in this browser.",
  ],
  credits: "I made this with Codex and Claude Opus 5.6. The city, trains and drone run in Three.js.",
  keywords: ["Chip Drop", "3D drone game", "AI city", "browser game", "rooftop delivery"],
  art: { src: "/games/chip-drop/cover.jpg", width: 1200, height: 630, alt: "A yellow courier drone over the miniature 2026 city" },
  nightStops: [
    { name: "Replit", x: 11, z: 40 },
    { name: "Google", x: 11, z: -20 },
    { name: "NVIDIA", x: -11, z: 20 },
    { name: "Supabase", x: 33, z: 40 },
    { name: "Codex", x: -33, z: 20 },
  ],
  stops: [
    { name: "Claude Code", x: -11, z: 40 },
    { name: "Gemini", x: 11, z: 20 },
    { name: "Grok", x: 33, z: 0 },
    { name: "Meta", x: -11, z: -20 },
    { name: "OpenAI", x: -33, z: 0 },
  ],
};
