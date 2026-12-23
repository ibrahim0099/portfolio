import type { ReactNode } from "react";
import {
  BOOKING_URL,
  YOUTUBE_URL,
  about,
  breakLine,
  finalCta,
  hero,
  MIN_VIDEOS_TO_SHOW,
  problems,
  services,
  socials,
  steps,
  videos,
  work,
} from "../content";
import { images, type Img } from "../images";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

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

function Section({ id, title, children, intro }: { id?: string; title: string; intro?: ReactNode; children: ReactNode }) {
  const headingId = `${id ?? title.toLowerCase().replace(/[^a-z]+/g, "-")}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="py-16 sm:py-28">
      <div className={container}>
        <h2 id={headingId} data-reveal className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {intro}
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden border-b border-line">
      <div className={`${container} grid items-end gap-12 pt-12 sm:pt-16 md:grid-cols-[1.3fr_0.7fr] md:gap-10 md:pt-0`}>
        <div className="md:self-center md:py-24">
          <h1 id="hero-title" className="text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.5rem] xl:text-[4.75rem]">
            {hero.headlineStart}
            <span className="text-accent">{hero.headlineAccent}</span>
            {hero.headlineEnd}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted sm:mt-8 sm:text-xl">{hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-10">
            <a href={BOOKING_URL} className="btn btn-lg">
              {hero.primary}
            </a>
            <a href="#work" className="text-link">
              {hero.secondary}
            </a>
          </div>
        </div>
        {/* Cut-out portrait sits on a neutral arch. Its bottom edge lines up with the section edge. */}
        <div className="relative mx-auto w-full max-w-[400px] md:max-w-[500px] md:pt-12">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[22%] rounded-t-full bg-sand" />
          <Picture img={images.hero} sizes="(min-width: 768px) 500px, 400px" priority className="relative block h-auto w-full" />
        </div>
      </div>
    </section>
  );
}

export function Problems() {
  return (
    <Section id="is-this-you" title={problems.title}>
      <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
        {problems.items.map((p) => (
          <li key={p} data-reveal className="card p-7 text-xl font-medium leading-snug tracking-[-0.01em] sm:p-8 sm:text-[1.375rem]">
            {p}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Services() {
  return (
    <Section id="services" title={services.title}>
      <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
        {services.items.map((s) => (
          <li key={s.name} data-reveal className="card flex flex-col p-7 sm:p-9">
            <h3 className="text-2xl font-semibold tracking-[-0.02em]">{s.name}</h3>
            <p className="mt-3 text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Steps() {
  return (
    <Section id="how-it-works" title={steps.title}>
      <ol className="grid gap-4 md:grid-cols-3 md:gap-5">
        {steps.items.map((s, i) => (
          <li key={s} data-reveal className="border-t border-ink/80 pt-6">
            <span aria-hidden="true" className="text-base font-semibold text-muted">
              Step {i + 1}
            </span>
            <p className="mt-3 text-xl leading-snug tracking-[-0.01em]">{s}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" title={work.title}>
      <ul className="grid gap-8 sm:gap-10">
        {work.items.map((w) => (
          <li key={w.name} data-reveal className="card overflow-hidden">
            <div className="border-b border-line bg-paper">
              <Picture img={images[w.image]} sizes="(min-width: 1152px) 1088px, calc(100vw - 40px)" className="block h-auto w-full" />
            </div>
            <div className="flex flex-col gap-4 p-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10 sm:p-9">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">{w.name}</h3>
                <p className="mt-2 max-w-2xl text-muted">{w.text}</p>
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
    <div className={`${container} pb-4`}>
      <figure data-reveal className="relative mx-auto max-w-[960px]">
        <Picture img={images.notes} sizes="(min-width: 1000px) 960px, calc(100vw - 40px)" className="block h-auto w-full rounded-[1.25rem]" />
        <figcaption className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink md:absolute md:left-10 md:top-1/2 md:mt-0 md:max-w-[17rem] md:-translate-y-1/2 md:text-[2rem] lg:left-14 lg:max-w-[19rem] lg:text-4xl">
          {breakLine}
        </figcaption>
      </figure>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 sm:py-28">
      <div className={container}>
        <div className="grid gap-10 md:grid-cols-[5fr_6fr] md:gap-14 lg:gap-20">
          <div data-reveal className="md:order-2 md:self-center">
            <h2 id="about-title" className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              {about.title}
            </h2>
            <div className="mt-8 space-y-5 text-muted sm:text-[1.1875rem]">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div data-reveal className="md:order-1">
            <Picture img={images.office} sizes="(min-width: 1152px) 470px, (min-width: 768px) 42vw, calc(100vw - 40px)" className="block h-auto w-full rounded-[1.25rem]" />
          </div>
        </div>
        <div className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-[3fr_7fr] sm:gap-5">
          <figure data-reveal>
            <Picture img={images.event} sizes="(min-width: 1152px) 320px, (min-width: 640px) 30vw, calc(100vw - 40px)" className="block h-auto w-full rounded-[1.25rem]" />
            <figcaption className="mt-3 text-base text-muted">{about.captionEvent}</figcaption>
          </figure>
          <figure data-reveal>
            <Picture img={images.team} sizes="(min-width: 1152px) 760px, (min-width: 640px) 70vw, calc(100vw - 40px)" className="block h-auto w-full rounded-[1.25rem]" />
            <figcaption className="mt-3 text-base text-muted">{about.captionTeam}</figcaption>
          </figure>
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
    <section aria-labelledby="cta-title" className="pb-20 pt-4 sm:pb-28">
      <div className={container}>
        <div data-reveal className="grid items-end overflow-hidden rounded-[1.75rem] border border-line bg-sand md:grid-cols-[1.2fr_0.8fr]">
          <div className="px-7 pb-4 pt-12 sm:px-12 sm:pt-16 md:self-center md:py-16 lg:px-16">
            <h2 id="cta-title" className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              {finalCta.title}
            </h2>
            <a href={BOOKING_URL} className="btn btn-lg mt-8 sm:mt-10">
              {finalCta.button}
            </a>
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
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-base">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer me" className="inline-block py-2 text-muted underline-offset-4 transition-colors hover:text-ink hover:underline">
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
