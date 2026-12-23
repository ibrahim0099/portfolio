import type { CSSProperties, ReactNode } from "react";
import {
  BOOKING_URL,
  COMMUNITY_URL,
  YOUTUBE_URL,
  about,
  breakLine,
  building,
  business,
  communityButton,
  finalCta,
  hero,
  learn,
  MIN_VIDEOS_TO_SHOW,
  paths,
  socials,
  videos,
  workingPhotos,
} from "../content";
import { images, type Img } from "../images";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

function Picture({
  img,
  sizes,
  className,
  priority = false,
  decorative = false,
}: {
  img: Img;
  sizes: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={decorative ? "" : img.alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}

function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

function Arrow() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M5 11L11 5M6 5h5v5" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 9h11M10 4.5L14.5 9 10 13.5" />
    </svg>
  );
}

function BookButton({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <a href={BOOKING_URL} className={`btn ${className}`}>
      {label}
      <ArrowRight />
    </a>
  );
}

/**
 * "Join the free community". While COMMUNITY_URL is empty it shows "Opening soon"
 * and is plain text, so nobody can click it.
 */
function CommunityButton({
  className = "",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const tone = dark ? "btn-outline-dark" : "btn-outline";
  if (COMMUNITY_URL) {
    return (
      <a
        href={COMMUNITY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn ${tone} ${className}`}
      >
        {communityButton.label}
        <Arrow />
        <NewTab />
      </a>
    );
  }
  return (
    <span aria-disabled="true" className={`btn ${tone} btn-soon ${className}`}>
      {communityButton.label}
      <span className="sr-only">,</span>
      <span className="soon-pill">{communityButton.soon}</span>
    </span>
  );
}

/** Small uppercase label above a heading or a group. */
function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-eyebrow font-semibold uppercase ${className}`}>
      {children}
    </p>
  );
}

/** Small uppercase heading with a rule that runs to the right edge. */
function GroupLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      data-reveal
      className={`mb-4 flex items-center gap-4 text-eyebrow font-semibold uppercase text-muted sm:mb-5 ${className}`}
    >
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </h3>
  );
}

/** Screenshot of one of my products in a small browser window. Decorative: the same products are listed below. */
function Window({
  image,
  className,
}: {
  image: "virtualtry" | "lookscraft" | "orzaqo";
  className: string;
}) {
  return (
    <div aria-hidden="true" className={`win ${className}`}>
      <div className="win-bar">
        <i />
        <i />
        <i />
      </div>
      <Picture
        img={images[image]}
        sizes="(min-width: 1024px) 300px, 200px"
        decorative
        className="block h-auto w-full"
      />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative -mt-16 overflow-hidden border-b border-line pt-16"
    >
      <div
        className={`${container} relative grid grid-cols-1 items-end gap-10 pt-8 sm:pt-12 lg:min-h-[min(calc(100svh-4rem),46rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-10 lg:pt-0`}
      >
        <div className="flex flex-col lg:self-center lg:py-[clamp(1.5rem,5vh,3.5rem)]">
          <h1
            id="hero-title"
            className="hero-title text-display font-bold max-[389px]:text-[2.4rem]"
          >
            <span className="block">{hero.headlineFirst}</span>{" "}
            {hero.headlineStart}
            <span className="text-accent">{hero.headlineAccent}</span>
            {hero.headlineEnd}
          </h1>
          <p className="mt-5 max-w-[36rem] text-lead text-muted sm:mt-6 lg:mt-[clamp(1rem,2.6vh,1.5rem)] lg:text-[1.25rem]">
            {hero.text}
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[560px]:flex-row min-[560px]:flex-wrap sm:mt-9 lg:mt-[clamp(1.25rem,3.6vh,2.25rem)]">
            <BookButton
              label={hero.primary}
              className="btn-xl w-full min-[560px]:w-auto lg:h-14"
            />
            <CommunityButton className="btn-xl w-full min-[560px]:w-auto lg:h-14" />
          </div>
          {/* Proof row, under the buttons */}
          <dl className="mt-9 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-3 lg:mt-[clamp(1.5rem,4.5vh,2.75rem)] lg:max-w-[40rem] lg:pt-[clamp(1rem,3vh,1.5rem)]">
            {hero.proof.map((p, i) => (
              <div
                key={p.big}
                className={`flex flex-col-reverse justify-end ${i > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""}`}
              >
                <dt className="mt-1 text-[0.9375rem] leading-snug text-muted lg:text-[0.875rem]">
                  {p.small}
                </dt>
                <dd className="text-[1.25rem] font-bold leading-tight tracking-[-0.025em] xl:text-[1.375rem]">
                  {p.big}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Cut-out portrait with three of my products in small windows around it. Windows never cover the face. */}
        <div className="hero-portrait relative mx-auto w-full max-w-[380px] sm:max-w-[440px] lg:mx-0 lg:w-full lg:max-w-none lg:pt-8 xl:-ml-[12%] xl:w-[112%]">
          <Window image="lookscraft" className="win-a" />
          <Picture
            img={images.hero}
            sizes="(min-width: 1280px) 530px, (min-width: 1024px) 38vw, (min-width: 640px) 440px, 380px"
            priority
            className="hero-cutout relative z-10 block h-auto w-full"
          />
          <Window image="virtualtry" className="win-b" />
          <Window image="orzaqo" className="win-c" />
        </div>
      </div>
    </section>
  );
}

export function Paths() {
  return (
    <section
      aria-labelledby="paths-title"
      className="pb-4 pt-10 sm:pt-14 lg:pt-16"
    >
      <div className={container}>
        <h2 id="paths-title" className="sr-only">
          {paths.title}
        </h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {paths.items.map((p, i) => {
            const dark = i === 1;
            return (
              <li
                key={p.title}
                data-reveal
                className={`group relative flex flex-col rounded-[1.5rem] p-7 sm:p-9 lg:p-11 ${dark ? "on-dark bg-ink text-paper" : "border border-line bg-card"}`}
              >
                <h3 className="text-[1.75rem] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[2.125rem] lg:text-[2.5rem]">
                  {p.title}
                </h3>
                <p
                  className={`mt-3 max-w-[26rem] sm:mt-4 lg:text-[1.1875rem] ${dark ? "text-paper/75" : "text-muted"}`}
                >
                  {p.text}
                </p>
                <a
                  href={p.href}
                  className={`mt-7 inline-flex items-center gap-2 self-start font-semibold after:absolute after:inset-0 after:rounded-[1.5rem] after:content-[''] sm:mt-9 ${dark ? "text-paper" : "text-accent"}`}
                >
                  <span className="underline decoration-1 underline-offset-[5px] [text-decoration-color:color-mix(in_srgb,currentColor_40%,transparent)] group-hover:[text-decoration-color:currentColor]">
                    {p.link}
                  </span>
                  <span className="transition-transform duration-200 motion-safe:group-hover:translate-x-1">
                    <ArrowRight />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  dark = false,
  long = false,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  dark?: boolean;
  long?: boolean;
}) {
  return (
    <div data-reveal className="max-w-4xl">
      {eyebrow && (
        <Eyebrow className={`mb-4 ${dark ? "text-paper/65" : "text-accent"}`}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 id={id} className={`${long ? "text-h2-long" : "text-h2"} font-bold`}>
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 max-w-[40rem] text-lead sm:mt-5 ${dark ? "text-paper/75" : "text-muted"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function Building() {
  return (
    <section
      id="building"
      aria-labelledby="building-title"
      className="section-y"
    >
      <div className={container}>
        <SectionHead
          id="building-title"
          title={building.title}
          intro={building.intro}
        />
        {/* Phones: swipe through the three products. From 768px: three cards in one row. */}
        <div
          role="region"
          aria-label="My products"
          tabIndex={0}
          data-reveal
          className="story-row section-gap -mx-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 md:mx-0 md:overflow-visible md:px-0 md:pb-0"
        >
          <ul className="flex snap-x snap-mandatory gap-3 md:grid md:grid-cols-3 md:gap-4 lg:gap-5">
            {building.items.map((w) => (
              <li
                key={w.name}
                className="card flex w-[78vw] max-w-[22rem] shrink-0 snap-start flex-col overflow-hidden md:w-auto md:max-w-none"
              >
                <div className="border-b border-line bg-paper">
                  <Picture
                    img={images[w.image]}
                    sizes="(min-width: 1280px) 400px, (min-width: 768px) 31vw, min(78vw, 352px)"
                    className="block h-auto w-full"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <h3 className="text-h3 font-semibold">{w.name}</h3>
                  <p className="mt-2 text-muted max-md:text-[1.0625rem]">
                    {w.text}
                  </p>
                  <a
                    href={w.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link mt-auto inline-flex items-center gap-1.5 self-start pt-5"
                  >
                    {w.domain}
                    <Arrow />
                    <NewTab />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div
          data-reveal
          className="mt-4 grid gap-3 rounded-[1.25rem] border border-accent/25 bg-accent/[0.06] p-6 sm:p-8 md:grid-cols-[16rem_1fr] md:items-baseline md:gap-8 lg:mt-5 lg:px-10"
        >
          <h3 className="text-h3 font-semibold">{building.behind.title}</h3>
          <p className="max-w-[44rem] text-ink/80 lg:text-[1.1875rem]">
            {building.behind.text}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Learn() {
  return (
    <section
      id="learn"
      aria-labelledby="learn-title"
      className="on-dark section-y bg-ink text-paper"
    >
      <div className={container}>
        <SectionHead
          id="learn-title"
          eyebrow={learn.eyebrow}
          title={learn.title}
          intro={learn.text}
          dark
        />
        <ul className="section-gap grid gap-x-6 gap-y-5 sm:grid-cols-2 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-8">
          {learn.items.map((item, i) => (
            <li
              key={item.name}
              data-reveal
              className="border-t border-paper/20 pt-4 sm:pt-5"
            >
              <span
                aria-hidden="true"
                className="hidden text-sm font-semibold tabular-nums text-paper/50 sm:block"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[1.3125rem] sm:mt-2 font-semibold tracking-[-0.02em]">
                {item.name}
              </h3>
              <p className="mt-1.5 text-paper/75 sm:mt-2">{item.text}</p>
            </li>
          ))}
        </ul>
        <div data-reveal className="section-gap">
          <CommunityButton dark className="btn-xl w-full min-[480px]:w-auto" />
          <p className="mt-4 max-w-[36rem] text-base text-paper/70">
            {learn.note}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Business() {
  return (
    <section
      id="business"
      aria-labelledby="business-title"
      className="section-y"
    >
      <div className={container}>
        <SectionHead
          id="business-title"
          eyebrow={business.eyebrow}
          title={business.title}
          long
        />
        <ul className="section-gap grid gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5">
          {business.problems.map((p) => (
            <li
              key={p}
              data-reveal
              className="card p-6 text-statement font-medium sm:p-7"
            >
              {p}
            </li>
          ))}
        </ul>

        <GroupLabel className="mt-12 sm:mt-14">
          {business.servicesTitle}
        </GroupLabel>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {business.services.map((s) => (
            <li key={s.name} data-reveal>
              <h4 className="text-[1.25rem] font-semibold tracking-[-0.02em]">
                {s.name}
              </h4>
              <p className="mt-1.5 text-muted">{s.text}</p>
            </li>
          ))}
        </ul>

        <GroupLabel className="mt-12 sm:mt-14">
          {business.stepsTitle}
        </GroupLabel>
        <ol className="grid gap-5 md:grid-cols-3 md:gap-8">
          {business.steps.map((s, i) => (
            <li key={s} data-reveal className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-white tabular-nums"
              >
                {i + 1}
              </span>
              <p className="pt-1">
                <span className="sr-only">Step {i + 1}: </span>
                {s}
              </p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-12 sm:mt-14">
          <BookButton
            label={business.button}
            className="btn-xl w-full min-[480px]:w-auto"
          />
        </div>
      </div>
    </section>
  );
}

/** Wide photo (image 04) with a short line. Not in the update 2 page order; add <WideBreak /> back in App.tsx to show it. */
export function WideBreak() {
  return (
    <div className={`${container} pb-2`}>
      <figure data-reveal className="relative mx-auto max-w-[960px]">
        <Picture
          img={images.notes}
          sizes="(min-width: 1000px) 960px, calc(100vw - 40px)"
          className="block h-auto w-full rounded-[1.25rem]"
        />
        <figcaption className="mt-5 text-h3 font-semibold text-ink md:absolute md:left-10 md:top-1/2 md:mt-0 md:max-w-[17rem] md:-translate-y-1/2 md:text-[2rem] md:leading-[1.15] lg:left-14 lg:max-w-[19rem] lg:text-[2.25rem]">
          {breakLine}
        </figcaption>
      </figure>
    </div>
  );
}

/**
 * A row of photos at one shared height, never cropped: each item is as wide as its photo's
 * aspect ratio allows. Phones and tablets swipe through them; from 1024px they fill one row.
 */
function PhotoRow({
  items,
  label,
  className = "",
}: {
  items: readonly { image: keyof typeof images; caption: string }[];
  label: string;
  className?: string;
}) {
  const ratios = items.map(
    (s) => images[s.image].width / images[s.image].height,
  );
  const sum = ratios.reduce((a, b) => a + b, 0);
  const gaps = (items.length - 1) * 20;
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      data-reveal
      className={`story-row -mx-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 ${className}`}
    >
      <ul className="flex snap-x snap-mandatory gap-3 sm:gap-4 lg:snap-none lg:gap-5">
        {items.map(({ image, caption }, i) => {
          const ratio = ratios[i];
          return (
            <li
              key={caption}
              className="story-item shrink-0 snap-start lg:min-w-0 lg:shrink"
              style={{ "--ar": ratio.toFixed(4) } as CSSProperties}
            >
              <figure>
                <Picture
                  img={images[image]}
                  sizes={`(min-width: 1280px) ${Math.round((1216 - gaps) * (ratio / sum))}px, (min-width: 1024px) ${Math.round((960 - gaps) * (ratio / sum))}px, ${Math.round(288 * ratio)}px`}
                  className="block h-auto w-full rounded-[1rem] lg:rounded-[1.25rem]"
                />
                <figcaption className="mt-3 text-[0.9375rem] leading-snug text-muted">
                  {caption}
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className={container}>
        <div className="grid gap-8 md:grid-cols-[5fr_6fr] md:gap-12 lg:gap-20">
          <div data-reveal className="md:order-2 md:self-center">
            <Eyebrow className="mb-4 text-accent">{about.eyebrow}</Eyebrow>
            <h2 id="about-title" className="text-h2-long font-bold">
              {about.title}
            </h2>
            <div className="mt-6 max-w-[36rem] space-y-5 text-muted sm:mt-8 lg:text-[1.1875rem]">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div data-reveal className="md:order-1">
            <Picture
              img={images.office}
              sizes="(min-width: 1280px) 520px, (min-width: 768px) 42vw, (min-width: 640px) 520px, calc(100vw - 40px)"
              className="mx-auto block h-auto w-full max-w-[520px] rounded-[1.25rem] md:max-w-none"
            />
          </div>
        </div>
        {/* Photos of me building, explaining and recording. Hidden until real photos are added in content.ts. */}
        {workingPhotos.length > 0 && (
          <PhotoRow
            items={workingPhotos.slice(0, 3)}
            label="Photos of Ibrahim at work"
            className="mt-10 sm:mt-16"
          />
        )}
        <PhotoRow
          items={about.story}
          label="Photos from 2018 to 2021"
          className="mt-10 sm:mt-16"
        />
      </div>
    </section>
  );
}

export function Videos() {
  if (videos.length < MIN_VIDEOS_TO_SHOW) return null;
  return (
    <section id="videos" aria-labelledby="videos-title" className="section-y">
      <div className={container}>
        <SectionHead id="videos-title" title="Videos" />
        <p data-reveal className="mt-5">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex items-center gap-1.5"
          >
            All videos on YouTube
            <Arrow />
            <NewTab />
          </a>
        </p>
        <ul className="section-gap grid gap-5 md:grid-cols-3">
          {videos.slice(0, 6).map((v) => (
            <li key={v.id} data-reveal className="card overflow-hidden">
              <a
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                  width={480}
                  height={360}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="block aspect-video h-auto w-full object-cover"
                />
                <span className="block p-6 text-lg font-semibold leading-snug group-hover:text-accent">
                  {v.title}
                  <NewTab />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="pb-16 pt-4 sm:pb-24">
      <div className={container}>
        <div
          data-reveal
          className="grid items-end overflow-hidden rounded-[1.75rem] border border-line bg-sand md:grid-cols-[1.4fr_0.6fr]"
        >
          <div className="px-6 pb-4 pt-10 sm:px-12 sm:pt-14 md:self-center md:py-16 lg:px-16">
            <h2 id="cta-title" className="text-h2 font-bold">
              {finalCta.title}
            </h2>
            <div className="mt-7 flex flex-col gap-3 min-[560px]:flex-row min-[560px]:flex-wrap sm:mt-9">
              <BookButton
                label={finalCta.button}
                className="btn-xl w-full min-[560px]:w-auto"
              />
              <CommunityButton className="btn-xl w-full min-[560px]:w-auto" />
            </div>
          </div>
          <Picture
            img={images.cta}
            sizes="(min-width: 768px) 380px, 320px"
            className="mx-auto block h-auto w-full max-w-[260px] sm:max-w-[320px] md:max-w-[380px]"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div
        className={`${container} flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between`}
      >
        <p className="text-base text-muted">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
          Ibrahim Ramzan
        </p>
        <nav aria-label="Social">
          <ul className="grid grid-cols-3 gap-x-6 gap-y-1 text-base min-[480px]:flex min-[480px]:flex-wrap">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-block min-w-6 py-2 text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {s.label}
                  <NewTab />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
