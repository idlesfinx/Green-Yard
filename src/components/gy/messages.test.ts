import { describe, it, expect } from "vitest";
import { orderMessage } from "./messages";
import { PLANTS, waLink } from "./data";

describe("order message", () => {
  it("lists each plant name with its quantity", () => {
    const msg = orderMessage([{ plant: PLANTS[0]!, qty: 3 }], 5400, "", "");
    expect(msg).toContain("1. Snake Plant x 3");
  });
  it("encodes line breaks in the WhatsApp link", () => {
    expect(waLink("a\nb")).toContain("?text=a%0Ab");
  });
});
