/** Only publish the behaviour a reader can learn from. All walkthroughs use illustrative inputs. */
type Study = {
  slug: string;
  project: string;
  number: string;
  topic: string;
  title: string;
  headline: string;
  description: string;
  card: [string, string, string];
  alt: string;
  intro: string;
  question: string;
  paragraphs: string[];
  exercise: string;
  branches: [string, string][];
  lesson: string;
  result: string;
  prompt: string;
  next: string;
  link?: [string, string];
};

export const studies: Study[] = [
  {
    slug: "strikebot", project: "strikebot", number: "01",
    topic: "Strikebot · Telegram",
    title: "Strikebot · Editing an order inside Telegram",
    headline: "Which order did I just change?",
    description: "Inside Strikebot’s Telegram interface. See how a list, a draft and an explicit update let someone edit one limit order without losing their place.",
    card: ["Two orders.", "One chat.", "Which one?"],
    alt: "A phone with two order messages and a pencil pointing at the second one",
    intro: "Put two orders for the same token in a Telegram chat. Go and answer a message from your mum. Come back ten minutes later. Now change the expiry on the second order. How sure are you that you picked the right one?",
    question: "What belongs in the chat?",
    paragraphs: [
      "Strikebot is a Telegram trading bot. One piece our team worked on was the interface for managing active limit orders. I want to show you a tiny part of that build. On a desktop I’d put a list on the left and an editor on the right. In a conversation, those two panels have to take turns.",
      "We gave each order its own row. The direction, token, amount and trigger price give the reader a way to recognise it. Edit and Close live on that row. The important detail is invisible. Each action points back to the particular order that produced it, even if the list has changed since you opened it.",
      "Open Edit and the bot repeats the current order. The buttons underneath show the values you’re working on, including the amount and expiry. A separate Update Order action commits the edit. The original gives you a reference while the buttons show what you’re about to change."
    ],
    exercise: "You only meant to change the expiry.",
    branches: [
      ["You open the wrong row", "The current order is visible before you change anything. Go back to the active list and check the amount on the other row."],
      ["You edit the expiry", "The new expiry belongs to the draft. The current order above it gives you something to compare against before tapping Update Order."],
      ["You return to a long list", "Search narrows the list. Clear removes the filter. Those two controls have a different job from closing an order."]
    ],
    lesson: "The back button is part of the design",
    result: "The result is an editor that fits in a conversation. Someone can recognise an order, inspect a proposed change and find their way back without typing an identifier. If I were testing this with someone, I’d interrupt them halfway through and ask them to point to the value that’s currently saved. That’s a much better test of the screen than asking whether the buttons look clear.",
    prompt: "What would you want to see before pressing Update?",
    link: ["Strikebot website", "https://www.strikebot.io/"], next: "retail-pos",
  },
  {
    slug: "erp-setup", project: "erp-setup", number: "02",
    topic: "ERP setup · Fuel retail",
    title: "Fuel station ERP setup · Sales, stock and month-end",
    headline: "How can a tank have minus 40 litres?",
    description: "A fuel retailer’s ERP setup connects sales, stock receipts, expenses and monthly accounts. Walk through a missing opening balance and a duplicate sale.",
    card: ["A tank with", "minus 40", "litres?"],
    alt: "A petrol pump next to a stock ledger with one line circled in red",
    intro: "An operator sells 40 litres before a manager enters the opening stock. The books now say minus 40 litres. The car has already left. Asking the driver to come back while we finish setting up the ERP seems a bit much.",
    question: "Who knows which number?",
    paragraphs: [
      "For a fuel retailer, our team set up a system that connects sales, stock receipts and expenses to the monthly accounts. We separated the jobs people do at the station. Operators can record sales and expenses. Managers and owners can enter the fuel received. The company’s name and records stay private here.",
      "The sales screen asks for litres, the selling rate and the total. It suggests a total and preserves the amount the operator actually entered. That distinction matters when you’re reconciling the day against a slip. Recalculating the total later could erase the very difference you’re looking for.",
      "Stock has a different job. Start with the opening book balance, add the fuel received and subtract the litres sold. We kept negative balances visible with a prompt to check for missing stock. Rounding that display up to zero would turn a useful warning into what looks like an empty tank."
    ],
    exercise: "Follow a sample shift through the books.",
    branches: [
      ["A 40 L sale comes in first", "With no opening entry yet, the book balance is −40 L. The operator can save the sale and the missing stock stays visible."],
      ["The manager records 1,000 L received", "The recorded balance becomes 960 L. That’s the book figure. A physical tank reading is a separate observation."],
      ["The original sale is submitted again", "Retrying the same saved request returns its existing entry. The balance stays at 960 L. A genuinely new sale has its own record."]
    ],
    lesson: "What the owner gets at month-end",
    result: "The daily totals are available to export. The monthly report keeps a separate average cost for each fuel and includes recorded expenses. Finalising the month locks its entries and preserves the snapshot. The most useful part of that setup is the trail back to the source. A manager can ask which delivery was missing and check the original entry before closing the month.",
    prompt: "Which number do you still check by hand at closing time?",
    next: "retail-pos",
  },
  {
    slug: "retail-pos", project: "retail-pos", number: "03",
    topic: "Point of sale · Retail",
    title: "Retail point of sale · When should stock change?",
    headline: "Does scanning a box mean it’s sold?",
    description: "A desktop point-of-sale case study on the moment stock changes, how a cashier finds a receipt and why a basket and a paid sale need separate states.",
    card: ["Scanned.", "Bagged.", "Sold?"],
    alt: "A desktop till printing a receipt next to a carton with a barcode",
    intro: "Someone puts two boxes on the counter. You scan both. They look at the total, put one back and pay for the other. Somewhere in those ten seconds your stock count needs to change exactly once.",
    question: "Where does the sale actually happen?",
    paragraphs: [
      "We worked on a desktop point-of-sale system for retail counters. The cashier could pick products by category, take payment and print a receipt. The person checking the till later needed a transaction history they could filter by date, till, cashier and status.",
      "The awkward bit sits between the two. Adding an item to a basket is useful for showing a running total. It’s a poor signal that a product has left the shop. A cashier might still change the quantity or the customer might decide to leave everything behind.",
      "In the sale path we built, the system records the transaction and checks the amount paid against the total before reducing inventory. It uses the items on that transaction. That puts the decision next to the payment and gives the cashier room to change the basket without making a stock adjustment for each scan."
    ],
    exercise: "Start with eight boxes on the shelf.",
    branches: [
      ["Scan two boxes", "The basket shows two. The store still has eight on the books. Scanning alone hasn’t recorded a paid transaction."],
      ["Take one box off the bill", "The final basket contains one box. The second scan never needed a compensating stock entry."],
      ["Record full payment for one", "One unit comes out of inventory. Seven remain. The transaction history gives the team a way to find that sale again."]
    ],
    lesson: "Now try finding the receipt",
    result: "Suppose a customer comes back tomorrow. They remember which counter they stood at and roughly when they visited. They have absolutely no idea what their transaction ID was. Filtering history by till and date gives the cashier a short list to check. That’s the other half of a checkout I care about. You should be able to explain a sale after the person who rang it up has gone home.",
    prompt: "What’s the hardest sale to trace at your counter?",
    next: "erp-setup",
  },
  {
    slug: "lead-automation", project: "floor-in-one", number: "04",
    topic: "Lead automation · CRM",
    title: "Lead automation · From quote form to confirmed enquiry",
    headline: "Two taps. How many leads?",
    description: "Follow a flooring enquiry from form submission to CRM acceptance. See how duplicate clicks, missing email and uncertain delivery change the response.",
    card: ["Two taps.", "One lead.", "Or none?"],
    alt: "Two taps on a quote form pointing to a single contact card",
    intro: "You’ve just asked for a flooring quote. The spinner is still going. You tap again. By the time it stops, the sales team could have two copies of the same job. Or you could be waiting for a call that nobody knows to make.",
    question: "When can the form say thanks?",
    paragraphs: [
      "Our team worked on getting website enquiries into a flooring company’s CRM. There’s a tempting shortcut here. Show the success screen as soon as someone presses the button and let the delivery finish in the background. It makes the form feel fast. It also makes a broken handoff very hard to spot.",
      "We checked the contact details and permission to respond before handing anything over. A phone number was required for this quote flow. Email was optional. If the visitor left it blank, we sent the supported contact fields and left the missing address alone. Nobody on the team needs to spend a morning emailing a placeholder.",
      "The delivery step brings matching submissions together while the request is in flight. The page waits for an explicit acceptance from the CRM. If the answer is ambiguous, it avoids another automatic send. The first request might already be in the sales queue."
    ],
    exercise: "What did the CRM actually say?",
    branches: [
      ["Two identical requests arrive together", "They share the same delivery attempt. Both can use the confirmed response without creating a second handoff."],
      ["The CRM accepts the enquiry", "The form can confirm it. The team has a real contact request even when the optional email field is empty."],
      ["The connection drops before a reply", "Delivery is uncertain. The flow avoids a false success message and a blind retry. Check the receiving system before resending."]
    ],
    lesson: "A test worth running on your own form",
    result: "I’d put the form and the sales inbox side by side, use a test contact and slow the connection down. Tap twice, then compare the confirmation on the phone with what the sales team received. We covered the duplicate and ambiguous responses in automated tests. Those tests answer a specific question about delivery. You still need the sales team to tell you whether the lead was any good.",
    prompt: "Where does a lead disappear in your setup?",
    next: "comment-to-dm",
  },
  {
    slug: "comment-to-dm", project: "noticd", number: "05",
    topic: "Social automation · Instagram",
    title: "Instagram comment-to-DM automation · When to stop",
    headline: "I asked for a link. Why am I in a survey?",
    description: "An Instagram comment-to-DM case study covering keyword matching, overlapping campaigns, follow-up questions and the point where automation should stop.",
    card: ["I asked", "for a link.", "That’s it."],
    alt: "A comment bubble, one private reply and a pause symbol",
    intro: "Imagine I comment ‘guide’ under your post because I want the price guide. You send it. Lovely. Then my phone goes off three more times asking for my email, my budget and a good time to call. I miss the days when we were just talking about a PDF.",
    question: "What did the person ask for?",
    paragraphs: [
      "We built comment and message flows for a creator publishing tool. A creator can choose which posts a rule applies to, pick a keyword and write the private reply containing the link. The interesting part is deciding which of several possible replies should go out.",
      "Take two campaigns, one for ‘guide’ and one for ‘price’. A reader writes ‘price guide please!’ under a post covered by both. The matcher accounts for punctuation and checks whole words. When two rules qualify, the first by priority wins. That makes the order of the rules a decision the creator can understand.",
      "Then the conversation pauses. A question can follow once the person replies. If they answer a question with a typed choice, the flow can save it with the conversation. An invalid email gets one more try. If that fails too, the exchange can move on without the address."
    ],
    exercise: "Try these comments against a ‘guide’ rule.",
    branches: [
      ["‘GUIDE, please!’", "Capital letters and punctuation don’t change the request. On a covered post, the guide rule can send its configured reply."],
      ["‘I enjoyed the guided tour’", "Guided is a different word. A rule looking for the whole word guide should leave that comment alone."],
      ["The reader never replies", "The follow-up questions wait. The flow has no answer to act on and it doesn’t keep chasing the person."]
    ],
    lesson: "Test the silence too",
    result: "We included tests for competing keywords, unanswered questions and late replies. I’d put one more check in any creator’s rehearsal. Read the first message on its own and close the chat. If the reader never comes back, did they still get the thing the post promised? For a link request, that’s a perfectly good end to the conversation.",
    prompt: "Which reply would you happily receive from a bot?",
    next: "auction-reminders",
  },
  {
    slug: "auction-reminders", project: "auction14", number: "06",
    topic: "Email automation · Auctions",
    title: "Auction reminder automation · Rechecking before send",
    headline: "The best email in the queue never went out.",
    description: "How an auction reminder checks for bids, opt-outs and listing changes just before delivery, with examples of when a queued email should be skipped.",
    card: ["Queued.", "Ready.", "Don’t send."],
    alt: "An envelope beside an alarm clock with a red stop mark",
    intro: "You ask for a reminder before an auction closes. The email gets queued. While it’s waiting, you place a bid. A few minutes later your inbox tells you to go and do the thing you just did. Very helpful.",
    question: "What changed while the email waited?",
    paragraphs: [
      "Our team worked on a reminder system for property auctions. Someone can ask for a closing reminder for a particular auction. That choice belongs to the auction they picked. A person watching two listings should be able to cancel one reminder and keep the other.",
      "The difficult bit is the gap between scheduling a message and actually sending it. At the first point the person may have asked for the reminder, the listing may be active and nobody may have bid on their behalf. Any of those facts can change before delivery.",
      "We added checks close to the point of sending. A matching bid can make the closing message unnecessary. A hold on the listing can stop an email already in the queue. When the property moves to a replacement auction, the old request doesn’t silently become a subscription to the new date."
    ],
    exercise: "A closing reminder is waiting. What happens next?",
    branches: [
      ["A matching bid arrives", "The final check sees the bid and skips the redundant closing reminder."],
      ["The person cancels one reminder", "That auction’s subscription is revoked. A separate active request for another auction can stay in place."],
      ["The listing goes on hold", "The queued reminder is suppressed. The earlier decision to add it to the queue doesn’t overrule the hold."]
    ],
    lesson: "How do you prove nothing happened?",
    result: "One of the tests starts with an eligible reminder, queues it and changes the listing before delivery. It then checks that the message stays unsent. Another covers two workers trying to pick up the same job. These are easy cases to miss if the only thing you look for is a message arriving in a test inbox. Sometimes the evidence you want is an empty one.",
    prompt: "Which of your scheduled messages could go stale?",
    next: "lead-automation",
  },
];

export const casePath = (s?: Study) => s ? `/case-studies/${s.slug}` : "/case-studies";
export const caseMarkdownPath = (s?: Study) => s ? casePath(s) + "/note.md" : "/case-studies.md";
export const findStudy = (slug: string) => studies.find((s) => s.slug === slug);
export const studyFor = (project: string) => studies.find((s) => s.project === project);
export const caseIntro = "Six software case studies from Abdul at Big O Soft. Explore Strikebot, fuel retail ERP, point of sale, CRM lead capture, Instagram DMs and auction reminders.";
export const caseTitle = "Software case studies · ERP, POS and automation";
export const feedPath = "/case-studies/feed.xml";
export type { Study };
