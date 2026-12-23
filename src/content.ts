// All page copy and links live here. Components only handle layout.

export const BOOKING_URL = "https://cal.com/ibrahim-ramzan";
export const YOUTUBE_URL = "https://www.youtube.com/@IbrahimRamzanAI";

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
];

export const hero = {
  // The highlighted part of the headline is rendered in the accent colour.
  headlineStart: "Everyone says you need AI. I'll show you where it ",
  headlineAccent: "pays off",
  headlineEnd: ".",
  text: "I'm Ibrahim, an AI consultant and builder. I help you decide what to automate and what to leave alone. Then I build it.",
  primary: "Book a call",
  secondary: "See what I've built",
};

export const problems = {
  title: "Is this you?",
  items: [
    "Your team answers the same questions every day.",
    "Leads come in and nobody follows up in time.",
    "You pay for AI tools and nothing has really changed.",
  ],
};

export const services = {
  title: "How I can help",
  items: [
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
};

export const steps = {
  title: "How it works",
  items: [
    "Tell me the problem. No technical words needed.",
    "You get a clear plan. If AI is the wrong answer, I'll tell you before you spend money on it.",
    "I build it, test it with your team and show you how to run it.",
  ],
};

export const work = {
  title: "Things I've built",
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
};

export const breakLine = "Understand the problem. Then build the thing that fixes it.";

export const about = {
  title: "I was building for businesses long before AI was the headline.",
  paragraphs: [
    "In 2019 I was at event stands with a small team, talking to business owners about what software could do for them.",
    "More than five years of building software later, the tools have changed. The job has not: understand the problem, then build the thing that fixes it.",
    "Today I run my own AI products, so I live with the same questions you do: what is worth building, what it costs and whether people use it.",
  ],
  captionEvent: "With the NerdWare Tech team at LIFT Pakistan, 2019",
  captionTeam: "NerdWare Tech, 2019",
};

// The Videos section stays hidden until there are at least three entries here.
// Add each published video as { id: "<YouTube video id>", title: "<video title>" }.
export const videos: { id: string; title: string }[] = [];
export const MIN_VIDEOS_TO_SHOW = 3;

export const finalCta = {
  title: "Bring the problem. I'll bring the plan.",
  button: "Book a call",
};

export const socials = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ibrahim-ramzan" },
  { label: "X", url: "https://x.com/Ibrahim__Ramzan" },
  { label: "YouTube", url: YOUTUBE_URL },
  { label: "Instagram", url: "https://www.instagram.com/ib.ramzan" },
  { label: "Threads", url: "https://www.threads.com/@ib.ramzan" },
  { label: "Facebook", url: "https://www.facebook.com/ibrahim.ramzan69" },
];
