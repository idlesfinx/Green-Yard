import { createFileRoute, Link } from "@tanstack/react-router";
import { ogImageMeta } from "@/components/gy/seo";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import pothos from "@/assets/pothos.webp";
import { Catalog } from "@/components/gy/Catalog";
import { btnGhost, btnPrimary, wrap } from "@/components/gy/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Green Yard — Indoor & Outdoor Plants Made Easy" },
      { name: "description", content: "Healthy indoor and outdoor plants. Add to cart and order on WhatsApp, or get help choosing for your space." },
      { property: "og:title", content: "Green Yard — Indoor & Outdoor Plants Made Easy" },
      { property: "og:description", content: "Pick plants and order on WhatsApp in seconds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...ogImageMeta,
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className={`${wrap} grid items-center gap-6 py-8 sm:gap-10 sm:py-16 lg:min-h-[min(620px,72svh)] lg:grid-cols-[1.3fr_0.8fr] lg:gap-20`}>
        <div>
          <p className="text-sm text-muted-foreground">Indoor & outdoor plants</p>
          <h1 className="mt-5 font-display text-5xl font-light leading-tight sm:text-7xl">Green Yard</h1>
          <p className="mt-4 max-w-lg font-display text-2xl font-light leading-snug sm:text-3xl">A little green.<br />A whole new feeling.</p>
          <p className="mt-5 max-w-sm text-sm text-muted-foreground">Plants for your home, balcony & garden.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className={btnPrimary}><a href="#plants">Shop plants <ArrowRight size={18} /></a></Button>
            <Button asChild variant="outline" className={`${btnGhost} bg-glass`}><Link to="/decorate">Help me choose</Link></Button>
          </div>
        </div>
        <a href="#plants" aria-label="Explore Golden Pothos and more plants" className="group glass-strong mx-auto block w-full max-w-sm overflow-hidden rounded-2xl">
          <div className="glass-photo"><img src={pothos} alt="Golden Pothos in a pot" className="plant-cutout aspect-[5/3] w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105 sm:aspect-[5/4] lg:aspect-square" /></div>
          <div className="flex items-center justify-between gap-4 p-5"><span><span className="block text-xs text-muted-foreground">A little favourite</span><span className="mt-1 block font-display text-xl">Golden Pothos</span></span><ArrowRight size={22} /></div>
        </a>
      </section>
      <div className="glass-deep border-y border-glass-border">
        <ul className={`${wrap} grid grid-cols-3 divide-x divide-border py-5 text-center text-xs font-medium sm:text-sm`}>
          <li className="px-2">Indoor & Outdoor</li><li className="px-2">WhatsApp ordering</li><li className="px-2">Free space help</li>
        </ul>
      </div>
      <Catalog />
      <section className={`${wrap} pb-20`}>
        <div className="grid items-center gap-6 border-t border-glass-border py-10 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-display text-3xl font-light sm:text-4xl">Not sure what will <b className="font-semibold">grow?</b></h2>
            <p className="mt-2 opacity-75">Send us your space. We'll pick the plants.</p>
          </div>
           <Button asChild className={btnPrimary}><Link to="/decorate">Decorate My Space <ArrowRight size={16} /></Link></Button>
        </div>
      </section>
    </>
  );
}
