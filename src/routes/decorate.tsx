import { createFileRoute } from "@tanstack/react-router";
import { ogImageMeta } from "@/components/gy/seo";
import calathea from "@/assets/calathea.webp";
import { DecorateForm } from "@/components/gy/DecorateForm";
import { eyebrow, wrap } from "@/components/gy/ui";

export const Route = createFileRoute("/decorate")({
  head: () => ({
    meta: [
      { title: "Decorate My Space — Green Yard" },
      { name: "description", content: "Tell us about your room, balcony or yard. We'll message you on WhatsApp with plants that fit." },
      { property: "og:title", content: "Decorate My Space — Green Yard" },
      { property: "og:description", content: "Free plant help for your space, on WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...ogImageMeta,
    ],
  }),
  component: Decorate,
});

function Decorate() {
  return (
    <section className={`${wrap} grid gap-10 py-12 lg:grid-cols-[1fr_1.4fr]`}>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className={eyebrow}>Decorate My Space</p>
        <h1 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">Tell us your space. <b className="font-semibold">We'll pick.</b></h1>
        <p className="mt-4 text-muted-foreground">Takes a minute. We reply on WhatsApp.</p>
        <img src={calathea} alt="Calathea plant" className="mt-8 hidden aspect-square w-full rounded-3xl glass-photo plant-cutout border border-glass-border object-contain p-6 lg:block" />
      </div>
      <DecorateForm />
    </section>
  );
}
