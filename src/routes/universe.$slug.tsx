import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { VENTURES } from "@/content/site";

export const Route = createFileRoute("/universe/$slug")({
  loader: ({ params }) => {
    const venture = VENTURES.find((v) => v.slug === params.slug);
    if (!venture) throw notFound();
    return { venture };
  },
  head: ({ loaderData }) => {
    const v = loaderData?.venture;
    if (!v) return { meta: [{ title: "Not found | Afzal Shafi" }, { name: "robots", content: "noindex" }] };
    const title = `${v.name} — ${v.theme} | Afzal Shafi`;
    return {
      meta: [
        { title },
        { name: "description", content: v.description },
        { property: "og:title", content: title },
        { property: "og:description", content: v.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: VenturePage,
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cosmic px-6 text-center">
      <p className="eyebrow text-gold">Not found</p>
      <h1 className="mt-4 font-display text-5xl font-light text-ivory">This world doesn't exist yet.</h1>
      <Link to="/" hash="universe" className="mt-8 text-sm tracking-[0.25em] text-gold">BACK TO THE UNIVERSE</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-cosmic text-ivory">This page didn't load.</div>
  ),
});

function VenturePage() {
  const { venture: v } = Route.useLoaderData();
  const i = VENTURES.findIndex((x) => x.slug === v.slug);
  const next = VENTURES[(i + 1) % VENTURES.length]!;
  return (
    <div className="bg-cosmic text-ivory">
      <Header />
      <main>
        <section className="px-6 pb-16 pt-40 lg:px-10">
          <div className="mx-auto max-w-5xl">
            <Link to="/" hash="universe" className="inline-flex items-center gap-2 text-[0.68rem] tracking-[0.28em] text-muted-foreground hover:text-gold">
              <ArrowLeft className="h-4 w-4" /> MY UNIVERSE
            </Link>
            <p className="eyebrow mt-14 text-gold">World {v.index} · {v.theme}</p>
            <h1 className="mt-5">{v.logo ? <><span className="sr-only">{v.name}</span><img src={v.logo} alt={`${v.name} logo`} className="h-16 max-w-full object-contain object-left md:h-20" /></> : <span className="font-display text-6xl font-light md:text-8xl">{v.name}</span>}</h1>
            <p className="mt-8 max-w-2xl font-display text-2xl font-light italic leading-snug text-ivory/85 md:text-3xl">"{v.description}"</p>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <img src={v.image} alt={v.imageAlt} width={1280} height={960} fetchPriority="high" className="aspect-[21/9] w-full object-cover" />
        </div>
        <section className="px-6 py-24 lg:px-10">
          <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-[1fr_2fr]">
            <p className="eyebrow text-gold">Focus areas</p>
            <ul className="divide-y divide-border border-y border-border">
              {v.focus.map((f, n) => (
                <Reveal as="li" key={f} delay={n * 60} className="flex items-baseline gap-6 py-5">
                  <span className="text-xs text-gold/60">0{n + 1}</span>
                  <span className="font-display text-2xl font-light">{f}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="mx-auto mt-20 max-w-5xl border border-dashed border-border p-10 text-center">
            <p className="eyebrow text-muted-foreground">Content placeholder</p>
            <p className="mt-3 text-muted-foreground">The full {v.name} story, verified projects and a link to its website will appear here.</p>
          </div>
        </section>
        <Link to="/universe/$slug" params={{ slug: next.slug }} className="group block border-t border-border px-6 py-20 text-center lg:px-10">
          <p className="eyebrow text-muted-foreground">Next world</p>
          <p className="mt-4 inline-flex items-center gap-4 font-display text-5xl font-light transition-colors group-hover:text-gold">
            {next.name} <ArrowRight className="h-8 w-8" />
          </p>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
