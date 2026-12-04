import { createFileRoute } from "@tanstack/react-router";
import { ogImageMeta } from "@/components/gy/seo";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import pothos from "@/assets/pothos.webp";
import { TOWNS, waLink } from "@/components/gy/data";
import { btnWa, wrap } from "@/components/gy/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Green Yard — WhatsApp +94 72 778 8828" },
      { name: "description", content: "Message Green Yard on WhatsApp. Open daily 8 am – 7 pm, serving Colombo and nearby towns." },
      { property: "og:title", content: "Contact Green Yard" },
      { property: "og:description", content: "Chat with us on WhatsApp for orders and plant advice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...ogImageMeta,
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className={`${wrap} grid items-center gap-10 py-14 md:grid-cols-2`}>
      <div>
        <h1 className="font-display text-4xl font-light leading-tight sm:text-5xl">Just <b className="font-semibold">message us.</b></h1>
        <a href={waLink("Hi Green Yard! 🌿 I have a question.")} target="_blank" rel="noreferrer" className={`${btnWa} mt-8`}><MessageCircle size={18} />WhatsApp +94 72 778 8828</a>
        <div className="mt-10 space-y-6">
          <p className="flex gap-3"><Clock className="shrink-0 text-primary" /><span><b className="block">Hours</b><span className="text-muted-foreground">Every day, 8 am – 7 pm</span></span></p>
          <p className="flex gap-3"><MapPin className="shrink-0 text-primary" /><span><b className="block">We serve</b><span className="text-muted-foreground">{TOWNS.join(", ")} & nearby</span></span></p>
        </div>
      </div>
      <img src={pothos} alt="Golden pothos plant" className="aspect-square w-full rounded-3xl glass-photo plant-cutout border border-glass-border object-contain p-6" />
    </section>
  );
}
