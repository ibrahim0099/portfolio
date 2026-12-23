import type { CSSProperties, ReactNode } from "react";
import {
  BOOKING_URL,
  YOUTUBE_URL,
  about,
  builtStrip,
  breakLine,
  finalCta,
  hero,
  MIN_VIDEOS_TO_SHOW,
  problems,
  services,
  socials,
  steps,
  stepsCta,
  videos,
  work,
} from "../content";
import { images, type Img } from "../images";

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";

/** Sum of the story photos' aspect ratios, used to size them in one row. */
const STORY_RATIO_SUM = about.story.reduce((sum, s) => sum + images[s.image].width / images[s.image].height, 0);

function Picture({ img, sizes, className, priority = false }: { img: Img; sizes: string; className?: string; priority?: boolean }) {
  return (
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={img.alt}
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
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M5 11L11 5M6 5h5v5" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 9h11M10 4.5L14.5 9 10 13.5" />
    </svg>
  );
}

function Section({ id, title, children, intro, band = false }: { id?: string; title: string; intro?: ReactNode; children: ReactNode; band?: boolean }) {
  const headingId = `${id ?? title.toLowerCase().replace(/[^a-z]+/g, "-")}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`section-y ${band ? "border-y border-line bg-card" : ""}`}>
      <div className={container}>
        <h2 id={headingId} data-reveal className="max-w-3xl text-h2 font-bold">
          {title}
        </h2>
        {intro}
        <div className="section-gap">{children}</div>
      </div>
    </section>
  );
}

/** Small uppercase label with a rule that runs to the right edge. */
function GroupLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h3 data-reveal className={`mb-4 flex items-center gap-4 text-eyebrow font-semibold uppercase text-muted sm:mb-5 ${className}`}>
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </h3>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero-bg relative -mt-16 overflow-hidden border-b border-line pt-16">
      <div className={`${container} relative grid items-end gap-8 pt-8 sm:gap-10 sm:pt-12 lg:min-h-[min(calc(100svh-9.5rem),50rem)] lg:grid-cols-[1.3fr_0.7fr] lg:gap-6 lg:pt-0`}>
        <div className="flex flex-col lg:self-center lg:py-[clamp(1.5rem,5vh,3.5rem)]">
          <h1 id="hero-title" className="hero-title text-display font-bold max-[389px]:text-[2.4rem]">
            <span className="block">{hero.headlineFirst}</span> {hero.headlineStart}
            <span className="text-accent">{hero.headlineAccent}</span>
            {hero.headlineEnd}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lead text-muted sm:mt-6 lg:mt-[clamp(1rem,2.6vh,1.5rem)] lg:max-w-[40rem] lg:text-[1.25rem]">{hero.text}</p>
          <div className="mt-7 flex flex-col items-start gap-x-7 gap-y-4 min-[480px]:flex-row min-[480px]:flex-wrap min-[480px]:items-center sm:mt-9 lg:mt-[clamp(1.25rem,3.6vh,2.25rem)]">
            <a href={BOOKING_URL} className="btn btn-xl w-full min-[480px]:w-auto lg:h-14">
              {hero.primary}
              <ArrowRight />
            </a>
            <a href="#work" className="text-link">
              {hero.secondary}
            </a>
          </div>
          <p className="mt-4 text-base text-muted lg:mt-3">{hero.note}</p>
          {/* Proof row: under the buttons on phones and tablets, above the headline on desktop */}
          <dl className="mt-9 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line pt-6 sm:mt-10 sm:grid-cols-3 lg:order-first lg:mb-[clamp(1.25rem,3.6vh,2.25rem)] lg:mt-0 lg:border-0 lg:pt-0 xl:flex xl:gap-x-7">
            {hero.proof.map((p, i) => (
              <div key={p.big} className={`flex flex-col-reverse justify-end ${i > 0 ? "sm:border-l sm:border-line sm:pl-6 xl:pl-7" : ""}`}>
                <dt className="mt-1 text-[0.9375rem] leading-snug text-muted lg:text-[0.875rem] xl:whitespace-nowrap xl:text-[0.9375rem]">{p.small}</dt>
                <dd className="text-[1.3125rem] font-bold leading-tight tracking-[-0.025em] sm:text-[1.375rem] xl:text-[1.5rem]">{p.big}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Cut-out portrait on a soft blue halo. Its bottom edge lines up with the section edge. */}
        <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[460px] lg:-mr-4 lg:justify-self-end lg:w-[112%] lg:max-w-[min(112%,calc(100svh-10rem))] lg:pt-6 xl:-mr-10">
          <div aria-hidden="true" className="hero-halo absolute inset-x-[2%] bottom-0 top-[20%] rounded-t-full" />
          <Picture img={images.hero} sizes="(min-width: 1280px) 560px, (min-width: 1024px) 40vw, (min-width: 640px) 460px, 400px" priority className="relative block h-auto w-full" />
        </div>
      </div>
    </section>
  );
}

export function BuiltStrip() {
  return (
    <div className="border-b border-line bg-card">
      <div className={`${container} flex flex-col gap-2.5 py-5 sm:flex-row sm:items-center sm:gap-10 sm:py-7`}>
        <p className="shrink-0 text-eyebrow font-semibold uppercase text-muted">{builtStrip.label}</p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 min-[390px]:gap-x-6 sm:gap-x-12 lg:gap-x-14">
          {builtStrip.names.map((n) => (
            <li key={n}>
              <a href="#work" className="text-[1.25rem] font-bold tracking-[-0.03em] text-ink/75 min-[390px]:text-[1.375rem] transition-colors hover:text-ink sm:text-[1.625rem] lg:text-[1.75rem]">
                {n}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CallBlock({ text, button, note }: { text: string; button: string; note?: string }) {
  return (
    <div data-reveal className="section-gap flex flex-col gap-5 rounded-[1.25rem] border border-line bg-card p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-10 lg:px-10">
      <div>
        <p className="text-h3 font-bold">{text}</p>
        {note && <p className="mt-2 text-base text-muted">{note}</p>}
      </div>
      <a href={BOOKING_URL} className="btn btn-lg w-full shrink-0 min-[480px]:w-auto min-[480px]:self-start md:self-auto">
        {button}
        <ArrowRight />
      </a>
    </div>
  );
}

export function Problems() {
  return (
    <Section
      id="is-this-you"
      title={problems.title}
      intro={
        <p data-reveal className="mt-4 max-w-[38rem] text-lead text-muted sm:mt-5">
          {problems.intro}
        </p>
      }
    >
      <GroupLabel>{problems.todayLabel}</GroupLabel>
      <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {problems.today.map((p) => (
          <li key={p} data-reveal className="card p-6 text-statement font-medium sm:p-7 lg:p-8">
            {p}
          </li>
        ))}
      </ul>
      <GroupLabel className="mt-10 sm:mt-14">{problems.nextLabel}</GroupLabel>
      <ul className="grid gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {problems.next.map((p) => (
          <li key={p} data-reveal className="rounded-[1.25rem] bg-ink p-6 text-statement font-medium text-paper sm:p-7 lg:p-8">
            {p}
          </li>
        ))}
      </ul>
      <CallBlock text={problems.ctaText} button={problems.ctaButton} note={hero.note} />
    </Section>
  );
}

export function Services() {
  return (
    <Section id="services" title={services.title} band>
      <ul className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:gap-5">
        {services.items.map((s, i) => (
          <li key={s.name} data-reveal className="flex flex-col rounded-[1.25rem] border border-line bg-paper p-6 sm:p-8 lg:p-9">
            <span aria-hidden="true" className="text-base font-semibold tabular-nums text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-h3 font-semibold sm:mt-4">{s.name}</h3>
            <p className="mt-2.5 max-w-[30rem] text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Steps() {
  return (
    <Section id="how-it-works" title={steps.title}>
      <ol className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
        {steps.items.map((s, i) => (
          <li key={s} data-reveal className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-ink/80 pt-5 md:block md:pt-6">
            <span aria-hidden="true" className="text-[2.5rem] font-bold leading-none tracking-[-0.04em] text-accent tabular-nums md:text-[3.25rem]">
              {i + 1}
            </span>
            <p className="text-statement md:mt-5">
              <span className="sr-only">Step {i + 1}: </span>
              {s}
            </p>
          </li>
        ))}
      </ol>
      <CallBlock text={stepsCta.text} button={stepsCta.button} />
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" title={work.title}>
      <ul className="grid gap-5 sm:gap-8">
        {work.items.map((w) => (
          <li key={w.name} data-reveal className="card overflow-hidden">
            <div className="border-b border-line bg-paper">
              <Picture img={images[w.image]} sizes="(min-width: 1152px) 1088px, calc(100vw - 40px)" className="block h-auto w-full" />
            </div>
            <div className="flex flex-col gap-4 p-6 sm:p-8 md:flex-row md:items-end md:justify-between md:gap-10 lg:px-10">
              <div>
                <h3 className="text-h3 font-semibold">{w.name}</h3>
                <p className="mt-2 max-w-[36rem] text-muted">{w.text}</p>
              </div>
              <a href={w.url} target="_blank" rel="noopener noreferrer" className="text-link inline-flex shrink-0 items-center gap-1.5">
                {w.domain}
                <Arrow />
                <NewTab />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function WideBreak() {
  return (
    <div className={`${container} pb-2`}>
      <figure data-reveal className="relative mx-auto max-w-[960px]">
        <Picture img={images.notes} sizes="(min-width: 1000px) 960px, calc(100vw - 40px)" className="block h-auto w-full rounded-[1.25rem]" />
        <figcaption className="mt-5 text-h3 font-semibold text-ink md:absolute md:left-10 md:top-1/2 md:mt-0 md:max-w-[17rem] md:-translate-y-1/2 md:text-[2rem] md:leading-[1.15] lg:left-14 lg:max-w-[19rem] lg:text-[2.25rem]">
          {breakLine}
        </figcaption>
      </figure>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className={container}>
        <div className="grid gap-8 md:grid-cols-[5fr_6fr] md:gap-12 lg:gap-20">
          <div data-reveal className="md:order-2 md:self-center">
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
            <Picture img={images.office} sizes="(min-width: 1280px) 520px, (min-width: 768px) 42vw, (min-width: 640px) 520px, calc(100vw - 40px)" className="mx-auto block h-auto w-full max-w-[520px] rounded-[1.25rem] md:max-w-none" />
          </div>
        </div>
        {/* Story photos in date order. Never cropped: each figure is as wide as its photo's aspect ratio
            allows at one shared height. Phones and tablets swipe through them; from 1024px they fill one row. */}
        <div
          role="region"
          aria-label="Photos from 2018 to 2021"
          tabIndex={0}
          data-reveal
          className="story-row -mx-5 mt-10 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:mt-16 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          <ul className="flex snap-x snap-mandatory gap-3 sm:gap-4 lg:snap-none lg:gap-5">
            {about.story.map(({ image, caption }) => {
              const img = images[image];
              const ratio = img.width / img.height;
              return (
                <li
                  key={caption}
                  className="story-item shrink-0 snap-start lg:min-w-0 lg:shrink"
                  style={{ "--ar": ratio.toFixed(4) } as CSSProperties}
                >
                  <figure>
                    <Picture
                      img={img}
                      sizes={`(min-width: 1280px) ${Math.round((1216 - 60) * (ratio / STORY_RATIO_SUM))}px, (min-width: 1024px) ${Math.round(
                        (960 - 60) * (ratio / STORY_RATIO_SUM),
                      )}px, ${Math.round(288 * ratio)}px`}
                      className="block h-auto w-full rounded-[1rem] lg:rounded-[1.25rem]"
                    />
                    <figcaption className="mt-3 text-[0.9375rem] leading-snug text-muted">{caption}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Hidden until at least MIN_VIDEOS_TO_SHOW videos are listed in content.ts. */
export function Videos() {
  if (videos.length < MIN_VIDEOS_TO_SHOW) return null;
  return (
    <Section
      id="videos"
      title="Videos"
      intro={
        <p data-reveal className="mt-5">
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1.5">
            All videos on YouTube
            <Arrow />
            <NewTab />
          </a>
        </p>
      }
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {videos.slice(0, 6).map((v) => (
          <li key={v.id} data-reveal className="card overflow-hidden">
            <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className="group block">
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
    </Section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="pb-16 pt-4 sm:pb-24">
      <div className={container}>
        <div data-reveal className="grid items-end overflow-hidden rounded-[1.75rem] border border-line bg-sand md:grid-cols-[1.2fr_0.8fr]">
          <div className="px-6 pb-4 pt-10 sm:px-12 sm:pt-14 md:self-center md:py-16 lg:px-16">
            <h2 id="cta-title" className="text-h2 font-bold">
              {finalCta.title.split(/(?<=\.) /).map((part, i) => (
                <span key={part} className="sm:block">
                  {i > 0 && " "}
                  {part}
                </span>
              ))}
            </h2>
            <a href={BOOKING_URL} className="btn btn-xl mt-7 w-full min-[480px]:w-auto sm:mt-9">
              {finalCta.button}
              <ArrowRight />
            </a>
            <p className="mt-4 text-base text-muted">{finalCta.note}</p>
          </div>
          <Picture img={images.cta} sizes="(min-width: 768px) 400px, 320px" className="mx-auto block h-auto w-full max-w-[320px] md:max-w-[400px]" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between`}>
        <p className="text-base text-muted">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Ibrahim Ramzan
        </p>
        <nav aria-label="Social">
          <ul className="grid grid-cols-3 gap-x-6 gap-y-1 text-base min-[480px]:flex min-[480px]:flex-wrap">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer me" className="inline-block min-w-6 py-2 text-muted underline-offset-4 transition-colors hover:text-ink hover:underline">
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
