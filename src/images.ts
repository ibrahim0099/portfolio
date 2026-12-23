// Web copies of the photos in the website kit (WebP, resized, never upscaled).
import heroSm from "./assets/images/hero-portrait-560.webp";
import heroMd from "./assets/images/hero-portrait-800.webp";
import heroLg from "./assets/images/hero-portrait-1080.webp";
import ctaSm from "./assets/images/cta-portrait-420.webp";
import ctaLg from "./assets/images/cta-portrait-670.webp";
import officeSm from "./assets/images/about-office-480.webp";
import officeLg from "./assets/images/about-office-768.webp";
import notesSm from "./assets/images/working-notes-640.webp";
import notesLg from "./assets/images/working-notes-960.webp";
import eventSm from "./assets/images/story-event-2019-400.webp";
import eventLg from "./assets/images/story-event-2019-720.webp";
import teamSm from "./assets/images/story-team-2019-640.webp";
import teamLg from "./assets/images/story-team-2019-1280.webp";
import cohortSm from "./assets/images/story-cohort-2018-480.webp";
import cohortLg from "./assets/images/story-cohort-2018-960.webp";
import launchSm from "./assets/images/story-launch-2021-480.webp";
import launchLg from "./assets/images/story-launch-2021-928.webp";
import vtSm from "./assets/images/work-virtualtry-680.webp";
import vtLg from "./assets/images/work-virtualtry-1352.webp";
import lcSm from "./assets/images/work-lookscraft-680.webp";
import lcLg from "./assets/images/work-lookscraft-1352.webp";
import ozSm from "./assets/images/work-orzaqo-680.webp";
import ozLg from "./assets/images/work-orzaqo-1352.webp";

export type Img = { src: string; srcSet: string; width: number; height: number; alt: string };

const img = (sm: string, smW: number, lg: string, lgW: number, width: number, height: number, alt: string): Img => ({
  src: lg,
  srcSet: `${sm} ${smW}w, ${lg} ${lgW}w`,
  width,
  height,
  alt,
});

export const images = {
  hero: {
    ...img(heroSm, 560, heroLg, 1080, 1080, 1075, "Ibrahim Ramzan smiling, in a navy shirt"),
    srcSet: `${heroSm} 560w, ${heroMd} 800w, ${heroLg} 1080w`,
  },
  cta: img(ctaSm, 420, ctaLg, 670, 670, 830, "Ibrahim Ramzan in a navy suit and blue tie"),
  office: img(officeSm, 480, officeLg, 768, 768, 960, "Ibrahim Ramzan sitting by an office window"),
  notes: img(notesSm, 640, notesLg, 960, 960, 720, "Ibrahim reading through printed notes"),
  event: img(eventSm, 400, eventLg, 720, 720, 960, "Ibrahim and two teammates standing behind the NerdWare stand at an event"),
  team: img(teamSm, 640, teamLg, 1280, 1280, 720, "Ibrahim with two members of the NerdWare Tech team in their office"),
  cohort: img(cohortSm, 480, cohortLg, 960, 960, 640, "Six men in jackets standing together outside an evening event"),
  launch: img(launchSm, 480, launchLg, 928, 928, 522, "Five men on stage at a product launch, holding a display box together"),
  virtualtry: img(vtSm, 680, vtLg, 1352, 1352, 688, "Screenshot of the VirtualTry website"),
  lookscraft: img(lcSm, 680, lcLg, 1352, 1352, 688, "Screenshot of the LooksCraft website"),
  orzaqo: img(ozSm, 680, ozLg, 1352, 1352, 688, "Screenshot of the Orzaqo website"),
};
export type ImageKey = keyof typeof images;
