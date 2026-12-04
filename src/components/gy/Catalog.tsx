import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Minus, Plus, Search } from "lucide-react";
import { PLANTS, rs, type Plant } from "./data";
import { useCart } from "./cart";
import { btn, wrap } from "./ui";

const FILTERS = ["All", "Indoor", "Outdoor", "Easy Care", "Pet Friendly"] as const;

function PlantCard({ plant }: { plant: Plant }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  return (
    <article className="group glass flex flex-col overflow-hidden rounded-2xl">
      <div className="glass-photo relative aspect-[4/5] overflow-hidden">
        <img src={plant.image} alt={plant.name} loading="lazy" className="plant-cutout h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-deep/55 px-3 py-1 text-xs font-semibold backdrop-blur-md">{plant.type}</span>
        {plant.petSafe && <span className="absolute right-3 top-3 rounded-full bg-deep/55 px-3 py-1 text-xs font-semibold backdrop-blur-md">Pet safe</span>}
      </div>
      <div className="flex items-baseline justify-between gap-2 px-4 pt-4">
        <h3 className="font-display text-lg font-semibold">{plant.name}</h3>
        <span className="shrink-0 font-semibold">{rs(plant.price)}</span>
      </div>
      <p className="mt-1 px-4 text-sm text-muted-foreground">{plant.tip}</p>
      <div className="mt-auto flex items-center gap-2 p-4">
        <div className="flex items-center rounded-full border border-border">
          <Button variant="ghost" size="icon" aria-label="Less" onClick={() => setQty(Math.max(1, qty - 1))} className="h-11 w-9"><Minus size={15} /></Button>
          <span className="w-5 text-center text-sm font-semibold">{qty}</span>
          <Button variant="ghost" size="icon" aria-label="More" onClick={() => setQty(Math.min(99, qty + 1))} className="h-11 w-9"><Plus size={15} /></Button>
        </div>
        <Button onClick={() => { add(plant.id, qty); setAdded(true); setQty(1); setTimeout(() => setAdded(false), 1600); }}
          className={`${btn} min-h-11 flex-1 px-3 ${added ? "bg-accent text-accent-foreground" : "bg-primary/85 text-primary-foreground backdrop-blur-md hover:bg-primary"}`}>
          {added ? <><Check size={16} />Added</> : "Add to Cart"}
        </Button>
      </div>
    </article>
  );
}

export function Catalog() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => PLANTS.filter((p) =>
    (f === "All" || (f === "Easy Care" ? p.easy : f === "Pet Friendly" ? p.petSafe : p.type === f)) &&
    p.name.toLowerCase().includes(q.trim().toLowerCase())), [f, q]);
  return (
    <section id="plants" className="glass-deep scroll-mt-20 border-y border-glass-border py-14">
      <div className={wrap}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl font-light sm:text-5xl">Our <b className="font-semibold">plants</b></h2>
          <label className="relative md:w-64"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search plants" className="h-11 w-full rounded-full border border-glass-border bg-glass pl-10 pr-4 text-base outline-none backdrop-blur-md focus:border-primary" /></label>
        </div>
        <div className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {FILTERS.map((x) => <Button variant="ghost" key={x} onClick={() => setF(x)} className={`min-h-10 shrink-0 rounded-xl px-4 text-sm font-medium transition backdrop-blur-md ${f === x ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-glass-border bg-glass text-muted-foreground hover:text-foreground"}`}>{x}</Button>)}
        </div>
        {list.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p) => <PlantCard key={p.id} plant={p} />)}</div>
          : <p className="mt-10 text-muted-foreground">No plants match. Try another filter.</p>}
      </div>
    </section>
  );
}
