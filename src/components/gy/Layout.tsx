import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Leaf, Menu, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X, Copy, Sprout } from "lucide-react";
import { rs, waLink } from "./data";
import { useCart } from "./cart";
import { orderMessage } from "./messages";
import { btnGhost, btnWa, wrap } from "./ui";

const NAV = [
  { l: "Plants", to: "/", hash: "plants" }, { l: "About us", to: "/about" },
  { l: "Space help", to: "/decorate" }, { l: "Contact", to: "/contact" },
] as const;

function NavLinks({ onClick, className }: { onClick?: () => void; className: string }) {
  return <>{NAV.map((n) => (
    <Link key={n.l} to={n.to} {...("hash" in n ? { hash: n.hash } : {})} onClick={onClick} className={className}
      activeOptions={{ exact: true, includeHash: true }} activeProps={{ "data-active": "true" }}>{n.l}</Link>
  ))}</>;
}

export function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/65 backdrop-blur-xl">
      <div className={`${wrap} flex h-16 items-center justify-between gap-3`}>
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-primary text-primary"><Leaf size={17} /></span>
          <span className="whitespace-nowrap font-display text-lg font-semibold">Green Yard</span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          <NavLinks className="text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:font-semibold data-[active=true]:text-foreground" />
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm text-muted-foreground transition hover:text-foreground sm:flex"><MessageCircle size={18} />WhatsApp</a>
          <Button variant="ghost" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`} className="flex h-11 items-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold transition hover:bg-card">
            <ShoppingBag size={17} />Cart<span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs text-primary-foreground">{count}</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu} className="h-11 w-11 rounded-xl border border-border lg:hidden">{menu ? <X size={20} /> : <Menu size={20} />}</Button>
        </div>
      </div>
      <div className={`grid overflow-hidden transition-all duration-300 lg:hidden ${menu ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav className="min-h-0"><div className={`${wrap} flex flex-col pb-4`}>
          <NavLinks onClick={() => setMenu(false)} className="border-b border-border py-3.5 text-base" />
          <a href={waLink()} target="_blank" rel="noreferrer" className="py-3.5 text-base text-primary">Chat on WhatsApp</a>
        </div></nav>
      </div>
    </header>
  );
}

export function CartDrawer() {
  const { open, setOpen, lines, set, total, count } = useCart();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState("");
  const [copied, setCopied] = useState(false);
  const send = () => {
    const msg = orderMessage(lines, total, name, note);
    setPreview(msg);
    window.open(waLink(msg), "_blank", "noopener");
  };
  const field = "w-full rounded-xl border border-input bg-background px-4 text-base outline-none focus:border-primary";
  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-deep/75 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-label="Your cart" className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-popover transition-transform duration-300 ${open ? "translate-x-0 shadow-2xl" : "invisible translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="text-xl font-semibold">Your cart ({count})</h2>
          <button onClick={() => setOpen(false)} aria-label="Close cart" className="grid h-11 w-11 place-items-center rounded-full hover:bg-muted"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {!lines.length ? (
            <div className="py-16 text-center text-muted-foreground"><Sprout className="mx-auto mb-3 text-primary" />Your cart is empty.<br />
              <Link to="/" hash="plants" onClick={() => setOpen(false)} className="mt-3 inline-block font-semibold text-primary">Browse plants</Link></div>
          ) : (<>
            <ul className="space-y-3">{lines.map(({ plant, qty }) => (
              <li key={plant.id} className="flex gap-3 rounded-2xl border border-border p-3">
                <img src={plant.image} alt={plant.name} className="h-20 w-20 shrink-0 rounded-xl bg-card object-contain p-1" />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2"><p className="truncate font-semibold">{plant.name}</p>
                    <button onClick={() => set(plant.id, 0)} aria-label={`Remove ${plant.name}`} className="text-muted-foreground hover:text-destructive"><Trash2 size={16} /></button></div>
                  <p className="text-xs text-muted-foreground">{rs(plant.price)} each</p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center rounded-full border border-border">
                      <button aria-label="Less" onClick={() => set(plant.id, qty - 1)} className="grid h-9 w-9 place-items-center"><Minus size={14} /></button>
                      <span className="w-6 text-center text-sm">{qty}</span>
                      <button aria-label="More" onClick={() => set(plant.id, qty + 1)} className="grid h-9 w-9 place-items-center"><Plus size={14} /></button>
                    </div>
                    <span className="text-sm font-semibold">{rs(plant.price * qty)}</span>
                  </div>
                </div>
              </li>))}
            </ul>
            <div className="mt-5 space-y-3">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" className={`${field} h-11`} />
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Note (optional)" className={`${field} py-3`} />
            </div>
            {preview && (
              <div className="mt-5 rounded-2xl bg-muted p-4">
                <p className="text-sm text-muted-foreground">WhatsApp didn't open? Copy and send this:</p>
                <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap font-sans text-sm">{preview}</pre>
                <button onClick={() => { navigator.clipboard.writeText(preview); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className={`${btnGhost} mt-3 min-h-10 text-sm`}><Copy size={14} />{copied ? "Copied!" : "Copy message"}</button>
              </div>)}
          </>)}
        </div>
        {lines.length > 0 && <div className="border-t border-border p-5">
          <div className="mb-3 flex justify-between text-lg"><span>Total</span><span className="font-semibold">{rs(total)}</span></div>
          <button onClick={send} className={`${btnWa} w-full`}><MessageCircle size={18} />Send the Order</button>
        </div>}
      </aside>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className={`${wrap} grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]`}>
        <div>
          <p className="font-display text-2xl font-semibold">Green Yard</p>
          <p className="mt-2 text-sm opacity-75">Indoor & Outdoor Plants Made Easy</p>
          <a href={waLink("Hi Green Yard! 🌿 I have a question.")} target="_blank" rel="noreferrer" className={`${btnWa} mt-6`}><MessageCircle size={18} />+94 72 778 8828</a>
        </div>
        <div className="space-y-1 text-sm"><p className="font-semibold">Hours</p><p className="opacity-75">Every day, 8 am – 7 pm</p>
          <p className="pt-4 font-semibold">We serve</p><p className="opacity-75">Colombo & nearby towns</p></div>
        <nav className="flex flex-col gap-2 text-sm"><NavLinks className="opacity-75 transition hover:opacity-100" /></nav>
      </div>
      <p className={`${wrap} border-t border-deep-foreground/15 py-6 text-xs opacity-60`}>© {new Date().getFullYear()} Green Yard</p>
    </footer>
  );
}
