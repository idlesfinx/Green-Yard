import { createFileRoute, Link } from "@tanstack/react-router";
import { ogImageMeta } from "@/components/gy/seo";
import { HeartHandshake, MessageCircle, ShieldCheck, ShoppingBag, Sun } from "lucide-react";
import hero from "@/assets/hero-leaves.webp";
import fern from "@/assets/fern.webp";
import { btnPrimary, eyebrow, wrap } from "@/components/gy/ui";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Green Yard — Our Story & How It Works" },
      { name: "description", content: "A family plant shop helping you pick plants that fit your space. See how ordering on WhatsApp works." },
      { property: "og:title", content: "About Green Yard" },
      { property: "og:description", content: "Who we are, how it works and why people choose Green Yard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...ogImageMeta,
    ],
  }),
  component: About,
});

const FACTS = [
  ["Who", "A small family team. Mom cares for every plant by hand."],
  ["What", "Healthy indoor & outdoor plants, plus help picking them."],
  ["When", "Order any time. We reply daily, 8 am – 7 pm."],
  ["Where", "Colombo and nearby towns."],
];
const WHY = [
  [Sun, "Plants that fit", "We match plants to your light."],
  [ShoppingBag, "No checkout hassle", "Cart → WhatsApp. Done."],
  [HeartHandshake, "Help for tricky spots", "Dark corner? Hot balcony? Ask us."],
  [ShieldCheck, "Healthy plants", "Cared for before they reach you."],
  [MessageCircle, "Real people", "A human replies, not a bot."],
] as const;

function About() {
  return (
    <>
      <section className={`${wrap} grid items-center gap-10 py-14 md:grid-cols-2`}>
        <div>
          <p className={eyebrow}>About us</p>
          <h1 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">No more <b className="font-semibold">guessing</b> which plant will live.</h1>
          <p className="mt-5 max-w-md text-muted-foreground">Most plants die because they're in the wrong spot. We help you pick the right ones for your home and routine.</p>
        </div>
        <img src={fern} alt="Boston fern in a pot" className="aspect-[4/3] w-full rounded-3xl glass-photo plant-cutout border border-glass-border object-contain p-6" />
      </section>
      <section className={`${wrap} grid gap-4 pb-16 sm:grid-cols-2 lg:grid-cols-4`}>
        {FACTS.map(([t, d]) => <div key={t} className="rounded-3xl bg-muted p-6"><p className="font-display text-2xl font-semibold text-primary">{t}</p><p className="mt-2 text-sm">{d}</p></div>)}
      </section>
      <section id="how" className="scroll-mt-20 bg-deep py-20 text-deep-foreground">
        <div className={wrap}>
          <h2 className="font-display text-4xl font-light">How it <b className="font-semibold">works</b></h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[["A", "Pick it yourself", ["Browse plants", "Add to cart", "Tap “Send the Order”"]], ["B", "Let us help", ["Fill the space form", "Send to WhatsApp", "We reply with ideas"]]].map(([k, t, s]) => (
              <div key={k as string} className="rounded-3xl border border-deep-foreground/15 p-7">
                <p className="text-sm opacity-60">Path {k as string}</p><h3 className="mt-1 font-display text-2xl font-semibold">{t as string}</h3>
                <ol className="mt-6 space-y-3">{(s as string[]).map((x, i) => <li key={x} className="flex items-center gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{i + 1}</span>{x}</li>)}</ol>
              </div>))}
          </div>
        </div>
      </section>
      <section className={`${wrap} py-20`}>
        <h2 className="font-display text-4xl font-light">Why <b className="font-semibold">Green Yard</b></h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WHY.map(([I, t, d]) => <div key={t} className="rounded-3xl border border-border p-6 transition hover:-translate-y-1 hover:border-primary"><I className="text-primary" /><h3 className="mt-4 font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>)}
        </div>
      </section>
      <section className="relative h-72 overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="relative grid h-full place-items-center bg-deep/50"><Link to="/" hash="plants" className={btnPrimary}>Shop plants</Link></div>
      </section>
    </>
  );
}
