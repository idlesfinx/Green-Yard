import { rs, type Plant } from "./data";

export function orderMessage(lines: { plant: Plant; qty: number }[], total: number, name: string, note: string) {
  const out = ["Hi Green Yard! 🌿 I'd like to order:", ""];
  lines.forEach((l, i) => out.push(`${i + 1}. ${l.plant.name} x ${l.qty}`));
  out.push("", `Estimated total: ${rs(total)}`);
  if (name.trim()) out.push(`Name: ${name.trim()}`);
  if (note.trim()) out.push(`Note: ${note.trim()}`);
  out.push("", "Please confirm availability and delivery. Thank you!");
  return out.join("\n");
}

export type SpaceForm = {
  where: string; light: string; needs: string[]; other: string;
  care: string; maintenance: string; town: string; otherTown: string;
};
export function spaceMessage(f: SpaceForm) {
  const town = f.town === "Other Town" ? f.otherTown.trim() || "Other" : f.town;
  return [
    "Hi Green Yard! 🌿 I'd like help decorating my space.",
    "",
    `📍 Where: ${f.where}`,
    `☀️ Light: ${f.light}`,
    `✅ Needs: ${f.needs.length ? f.needs.join(", ") : "None"}`,
    `🪴 I tend plants: ${f.care}`,
    `🛠️ Maintenance help: ${f.maintenance}`,
    `🏠 Town: ${town}`,
    f.other.trim() ? `📝 Notes: ${f.other.trim()}` : "",
  ].filter(Boolean).join("\n");
}
