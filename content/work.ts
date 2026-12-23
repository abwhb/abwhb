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
  example: { title: string; copy: string[] };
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
    example: {
      title: "Why the pad sizes differ",
      copy: [
        "There are three choices in the Elira example. The recommended hard-floor underlay is smaller than the rug. The washable one and the felt one both say 160 × 230 cm, and the felt one is sold out. If you’ve just measured a room twice, the difference between those numbers looks suspiciously like a mistake.",
        "This is where the little ‘Why this?’ link earns its space. A shopper has two separate questions. Do I want a pad at all? And if I do, why has the shop picked this one for me? Putting an explanation beside each choice lets someone check one particular suggestion without losing their place in the size list.",
        "My favourite test here is a change of mind. Start with the small rug, pick a pad, then switch to the 200 × 300 cm rug. Before opening the bag, can you tell which pad you’re about to buy and whether it still fits? That’s the part I’d watch in a usability test.",
      ],
    },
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
    example: {
      title: "An 86 cm bike and an 80 cm cupboard",
      copy: [
        "The folded dimensions shown for the Moma FOLD-E are 86 × 45 × 60 cm. Imagine the cupboard in your hall measures 80 cm across, 50 cm deep and 70 cm high inside. In the orientation shown, you’re six centimetres short. That’s a much quicker way to rule a bike in or out than comparing photos of it beside people of unknown height.",
        "Now take the same measurements to the station. You might care more about the space between the seats on a train, or how far the bike sticks out when it’s parked by your desk. The feature is identical. The number you reach for changes with the journey.",
        "I like to read a shop like this from the other end. Start at the front door, decide how much space is left when it swings open and then work backwards to the bike. The useful detail on the store page is the one that saves you from finding out on delivery day.",
      ],
    },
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
    example: {
      title: "Which clasp would you pick?",
      copy: [
        "There’s another small choice on the Lattice strap. One version comes with a titanium buckle. The other has a magnetic Fidlock clasp you can close with one hand. After reading a paragraph about the weave, that last detail was the first thing I could try to picture myself doing.",
        "The shell jacket on the same storefront takes a different route to the same idea. The hood comes off. Showing the jacket with the hood on and off gives someone deciding between a commute and a wet weekend a way to judge the shape for themselves. A close-up of the fabric would tell them very little about that.",
        "Here’s the exercise I’d give a team photographing this range. Pick one question per shot. Can I close the strap one-handed? Where does the collar sit with the hood off? What does the weave look like up close? Each question calls for a different crop, and one of them would probably make a better five-second video.",
      ],
    },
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
    example: {
      title: "What does one more bottle cost?",
      copy: [
        "Here’s the bit that’s easy to miss. Going from two bottles to three adds $22.50 to the bill. That’s less than the $25.50 average price of a bottle in the three-pack. The extra discount also applies to the two bottles you were already buying. A shopper deciding whether to spend another $23 can make that call from the totals alone.",
        "For a Shopify merchant, that leaves a useful test. Select three bottles on the product page, add them to the cart and then drop the quantity to two. In this example the two-pack should come back to $54. If the cart carries the 15% rate forward, the shopper and the store have different ideas about the offer.",
        "I’d repeat that check going the other way, too. Start with a single bottle and increase the quantity in the cart. The page, cart and checkout should agree on $76.50 for three, even if the customer never touched the highlighted offer on the product page.",
      ],
    },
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
    example: {
      title: "The photo I’d start with",
      copy: [
        "Imagine standing in a kitchen looking through the window at a proposed patio cover. You want to know how much of the sky you’ll still see. A photograph taken from the lawn tells you what the finished roof looks like from outside. A photograph taken from the doorway answers the question you came with.",
        "That’s why I like having the project gallery and the installation video within reach of each other on the SkyLift site. You can find a patio with a roofline that looks familiar, then watch how the parts you saw in the product photo relate to the whole structure. It’s much easier to follow the video once you know what you’re looking at.",
        "For a hardware store, I’d label the gallery photos by the questions people bring to the counter. Show me a pergola beside an existing gutter. Show me the space above the old roof. Show me the view from underneath. Someone who knows their own house can start there before they know the name of a single part.",
      ],
    },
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
    example: {
      title: "Two transfers with the same amount",
      copy: [
        "Suppose a friend paid for lunch on Tuesday and picked up a train ticket for you on Wednesday. By coincidence both came to the same amount. You paid them back twice. A week later, you’re trying to work out which payment belongs on a travel expense report.",
        "That’s a useful example for reviewing an AI receipt. The recipient and amount are identical. The dates let you separate the two transfers, but the purpose of each payment lives in the conversation with your friend. A transaction record alone can’t tell you what you ate for lunch.",
        "I’d put those two receipts next to each other and ask a reader to point to what they know for certain. Can they tell which details came from the transfer and which ones they still need to supply? A short note from the sender could be more useful here than a very confident guess. That’s the distinction I’d want to preserve when making a wallet history easier to read.",
      ],
    },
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
    example: {
      title: "What does the extra floor space cost?",
      copy: [
        "In the example pictured here, the 160 × 230 cm Clunes rug was A$343 and the 200 × 300 cm rug was A$514. That’s another A$171 for 40 cm of width and 70 cm of length. Those are the prices in this snapshot of the shop, so they may have changed since.",
        "The smaller rug covers 3.68 square metres. The larger one covers six. That works out to roughly 63% more rug for 50% more money. It sounds persuasive until you mark out the corners and realise one of them is now under the door.",
        "Try keeping the centre of the rug in the same place. The larger size reaches another 20 cm on either side and 35 cm further at each end. Those are the measurements I’d take to the sofa with a roll of masking tape. Having both sizes on screen at once makes that little bit of arithmetic possible without opening two tabs and trying to remember which price went with which size.",
      ],
    },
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
    example: {
      title: "A 150 cm sofa arrives in a 155 cm box",
      copy: [
        "The dimensions change again in the delivery section. The two-seater measures 150 cm wide, 75 cm deep and 85 cm high. The single carton listed for it measures 80 × 155 × 85 cm and weighs 40 kg. A tape measure across the living room wall only gets you halfway through that decision.",
        "Picture an apartment with a narrow lift and a turn on the landing. The first set of numbers is useful when you’re deciding where to put the sofa. The second set is what you’d want to send to the person helping you get it upstairs. Both sets belong to the same purchase, and it matters which one you copy.",
        "I’d also try switching from the two-seater to the three-seater with the specifications open. Can you still tell which configuration the measurements describe? It’s an easy detail to overlook when the two photographs show the same colour and fabric. A label as plain as ‘Sofa (2-Seater)’ does useful work here.",
      ],
    },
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
    example: {
      title: "A two-take rehearsal",
      copy: [
        "Here are two openings I could use for the very same video. ‘Today I’m going to show you how I use a teleprompter.’ Or, ‘Can you tell which of these two sentences I’m reading?’ The second one gives the person watching something to do before I’ve even shown them the app.",
        "Put each opening in its own hook, with a single explanation underneath them. Choose a camera and mic, check the voice level and place the reading line close to the lens. Record the two hooks at the same pace. Keeping the rest of the script in one place means a change to the explanation only has to be made once.",
        "For the first playback, close your eyes. Which version sounds like you’re talking to somebody? Then play it again with the sound off and watch where your eyes go at the end of each line. If you keep looking down, move the reading position and try those few seconds again. The rest of the take can wait.",
      ],
    },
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
    example: {
      title: "What happens if I keep typing?",
      copy: [
        "Say the draft starts with ‘I built a tiny Mac app.’ I ask the agent for a better opening. While it’s working, I remember why I built the thing in the first place and add a sentence about losing my place halfway through a recording. Now there are two versions of the same note, and I want a bit of each.",
        "Sticky Notes lets me save both. I can keep the line I wrote, pull a shorter opening out of the returned draft and read them together. That’s also a useful first test for the app. Give it a throwaway sentence, change it while the agent is working and look at the two versions before accepting an edit.",
        "Once the words sound right, the little play rectangle sends my pick to Paper Prompter. That’s where I find out whether the opening I liked on the page is one I can actually say into a camera. Sometimes the best edit is just taking out three words.",
      ],
    },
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
export const workPath = (project: Project) => findNote(project.id)?.path ?? (project.href?.startsWith("/case-studies/") ? project.href : `/work#${project.id}`);

/** The frames on the Work page. The agent illustration is an inline drawing. */
export function workImages(project: Project) {
  if (project.previewSrc) return [project.previewSrc];
  switch (project.id) {
    case "agents": return [];
    case "whack": return ["/games/whack/intro.webp"];
    case "reels": return ["/work/01.jpg", "/work/02.jpg", "/work/03.jpg"];
    default: return [`/work/${project.id}.webp`, ...(project.detail ? [`/work/${project.id}-detail.webp`] : [])];
  }
}
