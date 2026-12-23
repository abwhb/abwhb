import { CATEGORIES, PROJECTS, type Project } from "./projects";

/** Project notes describe the screens in the portfolio, including earlier versions. */
type WorkNote = {
  subject: string;
  description: string;
  question: string;
  intro: string;
  cover: string;
  heading: string;
  paragraph: string;
  second?: string;
  related: string;
};

const notes: Record<string, WorkNote> = {
  "haus-and-harbour": {
    subject: "Sizing rugs and underlays",
    description: "Explore the Haus & Harbour rug store and see how a shopper’s choice of rug size determines which underlays fit the room.",
    question: "Which pad goes under this rug?",
    intro: "A room photo is a good way to pick a rug. It’s a terrible way to pick an underlay. Once you’ve found a rug you like, you need to work out which pad fits underneath it without sticking out.",
    cover: "Haus & Harbour living room with a blue rug and two orange armchairs",
    heading: "One measurement, two decisions",
    paragraph: "Look at the Elira wool rug. Choose the 160 × 230 cm size and the page offers a 150 × 220 cm non-slip underlay for hard floors. Centre it and you’ve got five centimetres of clearance on every side. The pad options sit right under the rug sizes, so you can check the match before adding anything to the bag.",
    second: "Elira rug size selector and matching underlay options",
    related: "the-inspire-home",
  },
  "moma-bikes": {
    subject: "Shopping for a folding e-bike",
    description: "Explore the Moma Bikes storefront, from browsing electric and city bikes to checking how much room a folding commuter bike needs.",
    question: "Will the bike fit in my hallway?",
    intro: "Say you commute by train and keep your bike behind the front door. You could start in city bikes, folding bikes or electric bikes. All three describe the same ride. Only one tells you much about the hallway.",
    cover: "Moma Bikes storefront featuring the electric bike range",
    heading: "The size that matters after the ride",
    paragraph: "The category photos give you a quick way into the range. Further down the shop, the FOLD-E feature shows the bike’s folded dimensions alongside the wheel size. A 20-inch wheel tells you something about the ride. The folded measurements tell you whether you’ll get the door shut.",
    second: "Entry points for electric, folding and city bikes on the Moma Bikes shop",
    related: "graphene-x",
  },
  "graphene-x": {
    subject: "Technical clothing storefront",
    description: "See how the Graphene-X shop explains technical clothing through an M65 field jacket and a woven watch strap.",
    question: "How do you show what a fabric does?",
    intro: "The M65 field jacket is an easy place to start. Put two versions next to each other and you can see the cut, the hood and how high the collar sits. A material woven into a watch strap is trickier. You can’t see what happens after a sweaty run.",
    cover: "Side-by-side views of the Graphene-X M65 field jacket",
    heading: "From a jacket to a watch strap",
    paragraph: "Scroll from the outerwear to the Lattice straps. The shop shows the colours and weave in one overhead shot. The copy next to it follows the strap from a run to a rinse to dinner. That gives the reader a reason to care about the quick-drying yarn before getting into the material science.",
    second: "Graphene-X Lattice watch straps laid out beside the material description",
    related: "moma-bikes",
  },
  volumeos: {
    subject: "Shopify bundles and volume discounts",
    description: "A walkthrough of VolumeOS for Shopify. See how a quantity discount changes the unit price, total and savings before a shopper adds a bundle.",
    question: "What will three bottles actually cost?",
    intro: "A 15% discount sounds simple until you’re comparing packs of different sizes. The VolumeOS demo uses a $30 serum to put the numbers next to the decision. One bottle costs $30. Two bottles with 10% off cost $54 together.",
    cover: "VolumeOS quantity discount demo for a Shopify skincare store",
    heading: "Check the total before checkout",
    paragraph: "Pick three bottles and the discount changes to 15%. The original $90 becomes $76.50. That’s $13.50 saved, or $25.50 per bottle. The selector shows the total and the saving, and the add-to-cart button repeats the amount. You can compare the offers without putting three different orders through the cart.",
    second: "Three-bottle offer selected with the discounted total on the cart button",
    related: "haus-and-harbour",
  },
  skylift: {
    subject: "Roof riser hardware store",
    description: "Explore the SkyLift Hardware store and see how close-up product photography and a gallery of finished patios explain a roof riser.",
    question: "Where does that piece of hardware go?",
    intro: "A roof riser is a small part of a very big picture. A close-up can show you the metal bracket and the beam it supports. To understand what that changes about a patio, you need to take a few steps back.",
    cover: "SkyLift roof riser supporting a timber beam above roof tiles",
    heading: "Two views of the same part",
    paragraph: "The opening photo shows the point where the beam meets the roof. The gallery pulls back to show completed covers on different houses. Follow the gap between the existing roofline and the patio cover in each photo. That gap is the detail the close-up alone can’t explain.",
    second: "SkyLift gallery with wider views of completed patio covers",
    related: "walnur",
  },
  "klip-ai": {
    subject: "Crypto wallet and AI receipts",
    description: "A look at the Klip AI wallet, where username transfers and readable receipts help people recognise a payment when they come back to it.",
    question: "What was that payment for?",
    intro: "Try finding last Tuesday’s payment to a friend in a list of wallet addresses. The transaction might be right there. Recognising it a week later is the hard part.",
    cover: "Klip AI wallet homepage with links to its receipt and transfer features",
    heading: "The same payment, a week apart",
    paragraph: "Klip AI puts a username on the sending side of the flow and a readable receipt on the history side. They solve two different parts of that search. A username helps you recognise the recipient while you’re sending. A receipt gives you something more useful than a long transaction identifier when you’re reviewing expenses later.",
    related: "volumeos",
  },
  "the-inspire-home": {
    subject: "Comparing rug sizes online",
    description: "See how The Inspire Home helps shoppers compare rug shapes, measurements and prices, from a narrow runner to a large living room rug.",
    question: "How much more is the next size up?",
    intro: "You’ve measured the living room and two rugs would fit. One would sit under the coffee table. The other would reach the front legs of the sofa. You’re looking at the same colour and pattern, so the useful comparison is between sizes.",
    cover: "The Inspire Home storefront with a maroon rug in a furnished room",
    heading: "Keep the options in sight",
    paragraph: "On the Clunes Maroon Rug page, the runner and four larger sizes appear together. Each row pairs the dimensions with its price. You can compare 160 × 230 cm with 200 × 300 cm while the rug stays in view, then open the size guide if you’re still deciding.",
    second: "Clunes Maroon Rug with five sizes and their prices listed side by side",
    related: "walnur",
  },
  walnur: {
    subject: "Choosing a sofa online",
    description: "See how Walnur’s sofa product page brings fabric choices, colour swatches, seat height and delivery details into the same shopping flow.",
    question: "Which sofa did I just pick?",
    intro: "A sofa can look right in a room photo and still be the wrong sofa for your flat. The cover, the colour and the measurements all matter. Change one and it’s easy to lose track of the other two.",
    cover: "Walnur furniture shop with a close-up of a brown leather sofa",
    heading: "From a swatch to a seat",
    paragraph: "On the Bowral page, the swatches and fabric choices sit next to the sofa photo. Once you’ve picked a finish, the specifications separate overall height from seat height. On the two-seater shown here those numbers are 85 cm and 45 cm. One helps you check the window ledge. The other helps you compare it to the seat you already have.",
    second: "Ivory Bowral sofa with colour swatches and velvet, leather and fabric choices",
    related: "haus-and-harbour",
  },
  "paper-prompter": {
    subject: "Mac teleprompter for video",
    description: "Compare two openings on camera with Paper Prompter, an open-source Mac teleprompter with a centred script, adjustable pacing and recording controls.",
    question: "Which opening sounds better out loud?",
    intro: "Some openings look great on paper and sound ridiculous the second I say them. Paper Prompter lets me put both versions in the same script and hear them one after the other.",
    cover: "Paper Prompter reading stage with a highlighted phrase beside the Take panel",
    heading: "One script, two takes",
    paragraph: "Give each opening a name in the script editor. In the Take panel, choose “Hooks only” and read both back to back. The rest of the script stays in place. Once you’ve picked an opening, move the reading guide close to the camera, set a comfortable pace and record the full take.",
    second: "Paper Prompter script editor beside the centred reading view",
    related: "sticky-notes",
  },
  "sticky-notes": {
    subject: "Shared Mac notes for AI agents",
    description: "See how Sticky Notes for Mac shares a single Markdown draft with a local AI agent and lets you review changes before they reach your note.",
    question: "Can I hand off just this note?",
    intro: "When I’m working on a video, I might want two new opening lines. The rest of my notes have nothing to do with that request. Sticky Notes keeps the draft above my other windows and makes the handoff a choice I can make for one note.",
    cover: "Sticky Notes for Mac showing a floating note and draft controls",
    heading: "A draft you can review",
    paragraph: "Choose Agent on the note and ask for two alternative openings. Copy the instructions to a local agent that can work with files. It gets a Markdown draft in an exchange folder. When the edit comes back, review the changes before accepting them. The two openings can then go straight into Paper Prompter for a read-through.",
    related: "paper-prompter",
  },
};

export const sections = CATEGORIES.map((category) => ({
  category,
  id: category.toLowerCase(),
  entries: PROJECTS.filter((project) => project.category === category),
}));

export const workIndex = sections.flatMap((section) => section.entries);
export const projectNotes = PROJECTS.flatMap((project) => {
  const note = notes[project.id];
  return note ? [{ ...project, ...note, path: `/work/${project.id}` }] : [];
});

export type ProjectNote = (typeof projectNotes)[number];
export const findNote = (id: string) => projectNotes.find((entry) => entry.id === id);
export const workPath = (project: Project) => findNote(project.id)?.path ?? `/work#${project.id}`;

/** The frames on the Work page. The agent illustration is an inline drawing. */
export function workImages(project: Project) {
  switch (project.id) {
    case "agents": return [];
    case "whack": return ["/games/whack/intro.webp"];
    case "reels": return ["/work/01.jpg", "/work/02.jpg", "/work/03.jpg"];
    default: return [`/work/${project.id}.webp`, ...(project.detail ? [`/work/${project.id}-detail.webp`] : [])];
  }
}
