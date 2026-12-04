import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
const featherPartImage = "https://images.unsplash.com/photo-1710639605252-eb3461bd1f30?auto=format&fit=crop&w=1800&q=85";
import sunrise from "@/assets/sunrise.jpg";
import pathway from "@/assets/world-nextx.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Hero, useIntro } from "@/components/site/Hero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ContactForm } from "@/components/site/ContactForm";
import { StarField } from "@/components/site/StarField";
import { FeatherField, useParallax } from "@/components/site/Parallax";
import { CONTACT, FOOTPRINTS, JOURNAL, JOURNEY, PILLARS, VENTURES } from "@/content/site";
import { cn } from "@/lib/utils";

const TITLE = "Afzal Shafi | The Dream Maker — Dream Beyond Boundaries";
const DESC =
  "Discover the world of Afzal Shafi — The Dream Maker. Explore creativity, technology, entrepreneurship, nature, mentorship and the philosophy of turning dreams into meaningful possibilities.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Afzal Shafi",
          alternateName: "The Dream Maker",
          url: "https://afzalshafi.com",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { skipped, skip } = useIntro();
  useParallax();
  return (
    <div className="bg-cosmic text-ivory">
      <Header introClass={cn("intro-nav", skipped && "skip")} />
      <main>
        <Hero skipped={skipped} onSkip={skip} />
        <WingsWithin />
        <Universe />
        <Journey />
        <Philosophy />
        <Mentorship />
        <Footprints />
        <Journal />
        <Message />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}

function WingsWithin() {
  return (
    <section aria-labelledby="wings-title" className="relative overflow-hidden px-6 py-28 md:py-40 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[5fr_7fr]">
        <Reveal variant="img" className="float-soft relative mx-auto w-full max-w-sm lg:max-w-none">
          <img src={featherPartImage} alt="Close-up of a large white bird with delicate feather details" width={1024} height={683} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <div className="absolute -bottom-6 -right-6 hidden h-40 w-40 border border-gold/30 lg:block" aria-hidden="true" />
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow text-gold">The Philosophy</p>
            <h2 id="wings-title" className="mt-5 font-display text-5xl font-light text-ivory md:text-7xl">The Wings Within</h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-10 font-display text-3xl font-light italic leading-snug text-ivory/90 md:text-4xl">
              "I have always believed that dreams are not meant to remain in our imagination. They are meant to take flight."
            </p>
          </Reveal>
          <Reveal delay={250} className="mt-10 max-w-xl space-y-5 leading-relaxed text-muted-foreground">
            <p>
              For me, wings represent more than freedom. They represent courage when the path is uncertain, faith when challenges appear, imagination when possibilities seem limited, and the strength to rise again.
            </p>
            <p>The greatest achievement is not simply reaching new heights. It is helping others discover that they can rise too.</p>
          </Reveal>
          <Reveal delay={350} className="mt-14">
            <div className="gold-line line-grow max-w-md" />
            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.7rem] tracking-[0.35em] text-ivory/80">
              {["COURAGE", "IMAGINATION", "PURPOSE", "FREEDOM"].map((w, i) => (
                <span key={w} className="flex items-center gap-5">
                  {i > 0 && <span className="text-gold">—</span>}
                  {w}
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const WORLD_STYLES = [
  "lg:col-span-7 lg:row-span-2 aspect-[4/5] lg:aspect-auto",
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-5 aspect-[4/3]",
  "lg:col-span-12 aspect-[16/10] lg:aspect-[21/8]",
];

function Universe() {
  return (
    <section id="universe" aria-labelledby="universe-title" className="scroll-mt-20 bg-secondary px-6 py-28 md:py-40 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="My Universe" title="Different Dreams. One Purpose." />
          <Reveal delay={120}>
            <p className="max-w-lg leading-relaxed text-muted-foreground lg:ml-auto">
              Every initiative begins with a different idea, but each is connected by one belief: meaningful possibilities become real when creativity, innovation, nature and guidance come together.
            </p>
          </Reveal>
        </div>
        <div className="mt-20 grid gap-5 lg:grid-cols-12 lg:grid-rows-[minmax(320px,1fr)_minmax(320px,1fr)_auto]">
          {VENTURES.map((v, i) => (
            <Reveal key={v.slug} variant="scale" delay={i * 120} className={cn("relative", WORLD_STYLES[i])}>
              <Link
                to="/universe/$slug"
                params={{ slug: v.slug }}
                className="group absolute inset-0 block overflow-hidden"
                aria-label={`Explore ${v.name}`}
              >
                <img src={v.image} alt={v.imageAlt} width={1280} height={960} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-cosmic via-cosmic/40 to-transparent transition-opacity duration-700 group-hover:opacity-80" />
                <div className="absolute inset-0 ring-1 ring-inset ring-transparent transition-all duration-700 group-hover:ring-gold/50" />
                <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
                  <p className="eyebrow text-gold">World {v.index} · {v.theme}</p>
                  <h3 className="mt-3"><span className="sr-only">{v.name}</span>{v.logo ? <img src={v.logo} alt={`${v.name} logo`} className="h-12 max-w-[min(100%,16rem)] object-contain object-left md:h-14" /> : <span className="font-display text-4xl font-light text-ivory md:text-5xl">{v.name}</span>}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/70">{v.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.68rem] tracking-[0.28em] text-ivory transition-colors group-hover:text-gold">
                    EXPLORE {v.name.toUpperCase()} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative scroll-mt-20 overflow-hidden px-6 py-28 md:py-40 lg:px-10">
      <StarField className="pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="The Journey"
          title="Every Dream Has a Journey."
          lead="Behind every idea is a beginning, behind every beginning is a decision, and behind every achievement is the willingness to keep moving forward."
          align="center"
        />
        <ol className="relative mt-20">
          <span className="absolute left-4 top-0 h-full w-px bg-linear-to-b from-gold/0 via-gold/60 to-gold/0 md:left-1/2" aria-hidden="true" />
          {JOURNEY.map((m, i) => (
            <Reveal as="li" key={m.title} variant={i % 2 ? "up" : "left"} delay={80} className={cn("relative mb-14 pl-14 md:w-1/2 md:pl-0", i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right")}>
              <span
                className={cn(
                  "absolute top-1.5 h-3 w-3 rotate-45 border border-gold bg-cosmic left-[11px]",
                  i % 2 ? "md:-left-1.5" : "md:left-auto md:-right-1.5",
                )}
                aria-hidden="true"
              />
              <p className="eyebrow text-gold">Chapter 0{i + 1}</p>
              <h3 className="mt-2 font-display text-3xl font-light text-ivory">{m.title}</h3>
              <p className="mt-2 text-muted-foreground">{m.text}</p>
              <p className="mt-2 text-xs italic text-muted-foreground/60">[Date and story to be added]</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="scroll-mt-20 border-y border-border px-6 py-28 md:py-40 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="My Philosophy" title="Dreams Need More Than Wishes." />
        <Reveal delay={120}>
          <p className="mt-10 max-w-4xl font-display text-2xl font-light italic leading-snug text-ivory/85 md:text-4xl">
            "Dreams need courage to begin, creativity to imagine, discipline to grow and purpose to make a difference."
          </p>
        </Reveal>
        <div className="mt-20 grid border-t border-gold/30 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 120} className={cn("group border-b border-border py-10 md:px-8 lg:border-b-0", i > 0 && "lg:border-l", i % 2 === 1 && "md:border-l")}>
              <p className="font-display text-6xl font-light text-gold/40 transition-colors duration-700 group-hover:text-gold">{p.n}</p>
              <h3 className="mt-6 font-display text-3xl uppercase tracking-[0.15em] text-ivory">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Mentorship() {
  return (
    <section id="mentorship" aria-labelledby="mentorship-title" className="relative scroll-mt-20 overflow-hidden">
      <div data-parallax="0.2" className="absolute -inset-y-24 inset-x-0"><img src={pathway} alt="" width={1280} height={960} loading="lazy" className="h-full w-full object-cover opacity-60" /></div>
      <div className="absolute inset-0 bg-linear-to-r from-cosmic via-cosmic/85 to-cosmic/20" />
      <div className="relative mx-auto max-w-7xl px-6 py-32 md:py-48 lg:px-10">
        <div className="max-w-2xl">
          <SectionHeading eyebrow="Mentorship" title="Giving Others Their Wings." />
          <Reveal delay={120}>
            <p className="mt-8 font-display text-2xl font-light italic leading-snug text-ivory/90 md:text-3xl">
              "One of the most meaningful things we can do is help someone see a possibility they could not see before."
            </p>
          </Reveal>
          <Reveal delay={220} className="mt-8 space-y-5 leading-relaxed text-ivory/70">
            <p>
              Through NextX and my broader philosophy of mentorship, I want to encourage students and young people to explore technology, understand opportunities, develop confidence and make informed decisions about their future.
            </p>
            <p>Everyone has potential. Sometimes, all they need is direction, encouragement and someone willing to guide them.</p>
          </Reveal>
          <Reveal delay={300}>
            <Link to="/universe/$slug" params={{ slug: "nextx" }} className="mt-10 inline-block border border-gold/60 px-8 py-4 text-[0.7rem] tracking-[0.28em] text-gold transition-colors hover:bg-gold hover:text-primary-foreground">
              EXPLORE MENTORSHIP
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footprints() {
  return (
    <section aria-labelledby="footprints-title" className="px-6 py-28 md:py-40 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="Creative Footprints" title="Ideas Into Experiences." />
          <Reveal delay={120}>
            <p className="max-w-lg leading-relaxed text-muted-foreground lg:ml-auto">
              Creativity is not limited to one industry or one medium. It is the ability to see possibilities and turn them into meaningful experiences.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FOOTPRINTS.map((c, i) => (
            <Reveal key={c} delay={(i % 3) * 100} className={cn("group relative flex flex-col justify-between border border-dashed border-border bg-secondary p-8 transition-colors hover:border-gold/50", i % 3 === 1 ? "min-h-80 lg:translate-y-10" : "min-h-64")}>
              <p className="eyebrow text-muted-foreground">Project placeholder</p>
              <div>
                <p className="font-display text-5xl font-light text-gold/25">0{i + 1}</p>
                <h3 className="mt-4 font-display text-3xl font-light text-ivory">{c}</h3>
                <p className="mt-2 text-sm text-muted-foreground">Verified project and imagery to be added.</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journal() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="scroll-mt-20 bg-secondary px-6 py-28 md:py-40 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Journal"
          title="Thoughts Beyond the Horizon."
          lead="Reflections, ideas and lessons from a journey of dreams, creativity, technology, nature and personal growth."
        />
        <ul className="mt-16 divide-y divide-border border-y border-border">
          {JOURNAL.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 60} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-7 md:grid-cols-[120px_160px_minmax(0,1fr)_auto]">
              <span className="hidden font-display text-2xl text-gold/50 md:block">0{i + 1}</span>
              <span className="eyebrow hidden text-gold md:block">{a.category}</span>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-light text-ivory md:text-3xl">{a.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">Upcoming article · publication date to be announced</p>
              </div>
              <span className="text-[0.62rem] tracking-[0.25em] text-muted-foreground">COMING SOON</span>
            </Reveal>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted-foreground">These are proposed topics — the journal opens with the first published article.</p>
      </div>
    </section>
  );
}

function Message() {
  return (
    <section aria-labelledby="message-title" className="relative overflow-hidden">
      <div data-parallax="0.2" className="absolute -inset-y-24 inset-x-0"><img src={sunrise} alt="A golden sunrise over a sea of clouds, with a faint shape of white wings in the sky" width={1920} height={1088} loading="lazy" className="clouds-drift h-full w-[110%] max-w-none object-cover" /></div>
      <FeatherField className="pointer-events-none absolute inset-0 overflow-hidden" />
      <div className="absolute inset-0 bg-cosmic/45" />
      <div className="relative mx-auto max-w-4xl px-6 py-36 text-center md:py-52">
        <Reveal>
          <p className="eyebrow text-gold">A Message to Dreamers</p>
          <h2 id="message-title" className="mt-8 font-display text-4xl font-light leading-tight text-ivory md:text-6xl">
            "Never allow the boundaries of today to define the possibilities of tomorrow."
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-2xl leading-relaxed text-ivory/80">
            Dream boldly. Learn continuously. Create meaningfully. Rise through challenges. And whenever you reach a new height, help someone else discover their wings.
          </p>
          <p className="mt-10 font-display text-xl tracking-[0.3em] text-ivory">AFZAL SHAFI</p>
          <p className="mt-1 text-[0.6rem] tracking-[0.45em] text-gold">THE DREAM MAKER</p>
          <Link to="/" hash="connect" className="mt-12 inline-block bg-gold px-8 py-4 text-[0.7rem] font-semibold tracking-[0.28em] text-primary-foreground transition-colors hover:bg-ivory">
            LET'S BUILD SOMETHING MEANINGFUL
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Connect() {
  return (
    <section id="connect" aria-labelledby="connect-title" className="scroll-mt-20 px-6 py-28 md:py-40 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[5fr_7fr]">
        <div>
          <SectionHeading
            eyebrow="Connect"
            title="Every Great Connection Begins With a Conversation."
            lead="Have an idea, a collaboration opportunity, a creative vision or simply a thought worth sharing? I'd be glad to connect."
          />
          <Reveal delay={150} className="mt-12 space-y-6 text-sm">
            <div>
              <p className="eyebrow text-muted-foreground">Email</p>
              {CONTACT.email ? (
                <a href={`mailto:${CONTACT.email}`} className="mt-2 block text-ivory hover:text-gold">{CONTACT.email}</a>
              ) : (
                <p className="mt-2 italic text-muted-foreground">[Email address to be added]</p>
              )}
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Social</p>
              <ul className="mt-2 flex gap-6">
                {CONTACT.socials.map((s) => (
                  <li key={s.label}>
                    {s.href ? (
                      <a href={s.href} target="_blank" rel="noreferrer" className="text-ivory hover:text-gold">{s.label}</a>
                    ) : (
                      <span className="text-muted-foreground">{s.label} <span className="italic">(link to be added)</span></span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal delay={100} className="lg:pt-20">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
