// All page copy and links live here. Components only handle layout.
// Truth rules: no invented numbers, reviews, logos, member counts or results.
import type { ImageKey } from "./images";

export const BOOKING_URL = "https://cal.com/ibrahim-ramzan";
export const YOUTUBE_URL = "https://www.youtube.com/@IbrahimRamzanAI";

/**
 * Address of the free Skool community. Leave empty until the group is open:
 * every "Join the free community" button then shows "Opening soon" and cannot be clicked.
 * A production build on Vercel fails while this is empty (see scripts/prerender.mjs),
 * so the site cannot go live without it.
 */
export const COMMUNITY_URL = "";

export const tagline = "AI builder, consultant and teacher";

export const nav = [
  { label: "Building", href: "#building" },
  { label: "Learn", href: "#learn" },
  { label: "For business", href: "#business" },
  { label: "About", href: "#about" },
];

export const communityButton = {
  label: "Join the free community",
  soon: "Opening soon",
};

export const hero = {
  // Each sentence starts on its own line. The highlighted part is rendered in the accent colour.
  headlineFirst: "I build AI that works.",
  headlineStart: "Then I ",
  headlineAccent: "show you how",
  headlineEnd: ".",
  text: "I’m Ibrahim. I run my own AI products, help business owners use AI where it pays off, and share how I build it all.",
  primary: "Book a free call",
  // Proof row, shown under the buttons. Every line here must stay true: no invented numbers.
  proof: [
    { big: "Since 2019", small: "building software for businesses" },
    { big: "3 AI products", small: "built and running today" },
    { big: "No hand-offs", small: "you work directly with the builder" },
  ],
};

export const paths = {
  title: "Two paths", // read by screen readers only
  items: [
    {
      title: "I run a business",
      text: "Find out where AI saves you time or money, and where it does not.",
      link: "See how I can help",
      href: "#business",
    },
    {
      title: "I want to build with AI",
      text: "Learn how real AI systems are built, run and fixed.",
      link: "Learn with me",
      href: "#learn",
    },
  ],
};

export const building = {
  title: "What I’m building",
  intro: "I don’t only talk about AI. I build it, run it and fix it when it breaks.",
  items: [
    {
      name: "VirtualTry",
      text: "Lets shoppers try on glasses with their camera, inside Shopify and WooCommerce stores.",
      url: "https://www.virtualtry.shop",
      domain: "virtualtry.shop",
      image: "virtualtry",
    },
    {
      name: "LooksCraft",
      text: "An AI studio for making series where the characters stay the same in every episode.",
      url: "https://www.lookscraft.com",
      domain: "lookscraft.com",
      image: "lookscraft",
    },
    {
      name: "Orzaqo",
      text: "Helps online stores get found when people shop with AI assistants.",
      url: "https://orzaqo.com",
      domain: "orzaqo.com",
      image: "orzaqo",
    },
  ] as const,
  behind: {
    title: "Behind the scenes",
    text: "A team of AI bots helps me run my products. They draft support replies, content, sales messages and reports. I approve what goes out.",
  },
};

export const learn = {
  eyebrow: "Learn with me",
  title: "Learn how it’s really built.",
  text: "Most AI lessons stop when the demo works. I share what comes after: hosting, costs, security, and what to do when it breaks.",
  items: [
    { name: "Build along", text: "Follow a real build from an empty folder to a working system." },
    { name: "Take the files", text: "Workflows, prompts and templates you can use in your own project." },
    { name: "See what broke", text: "Real failures from my own systems, and how I fixed them." },
    { name: "Ask questions", text: "Bring the thing you are stuck on. Beginners are welcome." },
  ],
  // No member counts, reviews, student results or income claims. There are none yet.
  note: "Free to join. We are just getting started, so you will be one of the first.",
};

export const business = {
  eyebrow: "For business owners",
  title: "Everyone says you need AI. I’ll show you where it pays off.",
  problems: [
    "Your team answers the same questions every day.",
    "Leads come in and nobody follows up in time.",
    "You pay for AI tools and nothing has really changed.",
  ],
  servicesTitle: "How I can help",
  services: [
    {
      name: "AI audit",
      text: "One call and a written plan. You learn what to automate, what to skip and what to do first.",
    },
    {
      name: "AI support desk",
      text: "Common customer questions get answered from your own information. Your team handles the rest.",
    },
    {
      name: "Lead follow-up system",
      text: "Every enquiry gets a reply, a follow-up and a place in your pipeline.",
    },
    {
      name: "Custom AI tools",
      text: "When nothing on the market fits, I build it, on its own or inside the software you already use.",
    },
  ],
  stepsTitle: "How it works",
  steps: [
    "Tell me the problem. No technical words needed.",
    "You get a clear plan. If AI is the wrong answer, I’ll tell you before you spend money on it.",
    "I build it, test it with your team and show you how to run it.",
  ],
  button: "Book a free call",
};

export const breakLine = "Understand the problem. Then build the thing that fixes it.";

export const about = {
  eyebrow: "About me",
  title: "Builder first. Consultant and teacher because of it.",
  // Approved text (update 1) word for word, split into paragraphs only, plus the line from update 2.
  // The 12-person team is the only number here. Never name a company next to it.
  paragraphs: [
    "In 2019 I was at event stands with a small team, talking to business owners about what software could do for them.",
    "Since then I have spent more than five years building software and led a 12‑person engineering team. The tools have changed. The job has not: understand the problem, then build the thing that fixes it.",
    "Today I run my own AI products, so I live with the same questions you do: what is worth building, what it costs and whether people use it.",
    "I also share what I learn while building: what worked, what broke and what it cost.",
  ],
  // Story photos, shown as one row in date order (2018, 2019, 2019, 2021). Captions have no dates, as asked.
  story: [
    { image: "cohort", caption: "Startup cohort, Islamabad" },
    { image: "team", caption: "NerdWare Tech" },
    { image: "event", caption: "With the NerdWare Tech team at LIFT Pakistan" },
    { image: "launch", caption: "At a product launch" },
  ] as const,
};

/**
 * Up to three real photos of Ibrahim building, explaining and recording (update 2).
 * Add each file to src/images.ts first, then list it here as { image: "<key>", caption: "<caption>" }.
 * Nothing shows while this list is empty. Never use stock or AI-made photos here.
 */
export const workingPhotos: { image: ImageKey; caption: string }[] = [];

// The Videos section stays hidden until there are at least three entries here.
// Add each published video as { id: "<YouTube video id>", title: "<video title>" }.
export const videos: { id: string; title: string }[] = [];
export const MIN_VIDEOS_TO_SHOW = 3;

export const finalCta = {
  title: "Build it with me, or let me build it for you.",
  button: "Book a free call",
};

export const socials = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ibrahim-ramzan" },
  { label: "X", url: "https://x.com/Ibrahim__Ramzan" },
  { label: "YouTube", url: YOUTUBE_URL },
  { label: "Instagram", url: "https://www.instagram.com/ib.ramzan" },
  { label: "Threads", url: "https://www.threads.com/@ib.ramzan" },
  { label: "Facebook", url: "https://www.facebook.com/ibrahim.ramzan69" },
];
