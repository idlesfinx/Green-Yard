import { createContext, useContext, useState, type ReactNode } from "react";
import { PLANTS, type Plant } from "./data";

type Ctx = {
  items: Record<string, number>;
  add: (id: string, q: number) => void;
  set: (id: string, q: number) => void;
  count: number;
  lines: { plant: Plant; qty: number }[];
  total: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  clear: () => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const set = (id: string, q: number) =>
    setItems((p) => {
      const n = { ...p };
      if (q <= 0) delete n[id];
      else n[id] = Math.min(q, 99);
      return n;
    });
  const add = (id: string, q: number) => set(id, (items[id] ?? 0) + q);
  const lines = PLANTS.filter((p) => items[p.id]).map((plant) => ({ plant, qty: items[plant.id] ?? 0 }));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.plant.price, 0);
  return (
    <CartCtx.Provider value={{ items, add, set, count, lines, total, open, setOpen, clear: () => setItems({}) }}>
      {children}
    </CartCtx.Provider>
  );
}
export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("CartProvider missing");
  return c;
};
