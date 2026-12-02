import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TOWNS, waLink } from "./data";
import { spaceMessage } from "./messages";
import { btnWa } from "./ui";

function Choice({ name, options, value, onChange, legend }: { name: string; options: string[]; value: string; onChange: (v: string) => void; legend: string }) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">{options.map((o) => (
        <label key={o} className={`flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${value === o ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"}`}>
          <input type="radio" name={name} checked={value === o} onChange={() => onChange(o)} className="sr-only" />{o}
        </label>))}</div>
    </fieldset>
  );
}

export function DecorateForm() {
  const [where, setWhere] = useState("Indoor");
  const [light, setLight] = useState("Bright Indirect Light");
  const [needs, setNeeds] = useState<string[]>([]);
  const [other, setOther] = useState("");
  const [care, setCare] = useState("Once a week");
  const [maintenance, setMaintenance] = useState("Just setup advice first");
  const [town, setTown] = useState("");
  const [otherTown, setOtherTown] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");
  const toggle = (n: string) => setNeeds((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!town || (town === "Other Town" && !otherTown.trim())) return setError("Please choose your town.");
    setError("");
    const msg = spaceMessage({ where, light, needs, other, care, maintenance, town, otherTown });
    setSent(msg);
    window.open(waLink(msg), "_blank", "noopener");
  };
  const input = "h-12 w-full rounded-xl border border-input bg-background px-4 text-base outline-none focus:border-primary";
  return (
    <form onSubmit={submit} className="space-y-8 rounded-2xl border border-border bg-card/80 p-5 backdrop-blur-xl sm:p-8">
      <Choice legend="Where are plants needed?" name="where" value={where} onChange={setWhere} options={["Indoor", "Outdoor", "Both (Indoor & Outdoor)"]} />
      <Choice legend="Lighting in the space" name="light" value={light} onChange={setLight} options={["Low / Shady Light", "Bright Indirect Light", "Direct Sunlight", "Mix of Sun & Shade"]} />
      <fieldset>
        <legend className="mb-3 font-semibold">Any special needs?</legend>
        <div className="flex flex-wrap gap-2">{["Pet friendly", "Low maintenance / busy schedule", "Air-purifying / fresh look"].map((n) => (
          <label key={n} className={`flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${needs.includes(n) ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"}`}>
            <input type="checkbox" checked={needs.includes(n)} onChange={() => toggle(n)} className="sr-only" />{n}
          </label>))}</div>
        <textarea value={other} onChange={(e) => setOther(e.target.value)} rows={2} placeholder="Other notes (optional)" className="mt-3 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none focus:border-primary" />
      </fieldset>
      <Choice legend="How often do you tend to plants?" name="care" value={care} onChange={setCare} options={["Every day", "A few times a week", "Once a week", "Not sure / need easy ones"]} />
      <Choice legend="Do you need our maintenance help?" name="maint" value={maintenance} onChange={setMaintenance} options={["Yes, regular care/maintenance help", "Just setup advice first", "No, I will care for them myself"]} />
      <div>
        <label htmlFor="town" className="mb-3 block font-semibold">Your town</label>
        <select id="town" value={town} onChange={(e) => setTown(e.target.value)} className={input}>
          <option value="">Choose your town</option>{TOWNS.map((t) => <option key={t}>{t}</option>)}<option>Other Town</option>
        </select>
        {town === "Other Town" && <input value={otherTown} onChange={(e) => setOtherTown(e.target.value)} placeholder="Type your town" className={`${input} mt-3`} />}
      </div>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <div>
        <Button type="submit" className={`${btnWa} w-full`}><MessageCircle size={18} />Send to WhatsApp</Button>
        {sent && <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-muted p-3 font-sans text-sm">{sent}</pre>}
      </div>
    </form>
  );
}
