import { priceCart } from "@/server/services/checkoutService";
import { findProduct } from "@/data/products";

describe("priceCart", () => {
  it("prices from the catalogue, not the client", () => {
    const ramen = findProduct("ramen-box")!;
    const result = priceCart([{ slug: "ramen-box", qty: 2 }]);
    expect(result).toMatchObject({
      ok: true,
      data: [{ qty: 2, unitCents: ramen.studentPriceCents }],
    });
  });

  it("merges duplicate lines and enforces the per-item limit on the merged total", () => {
    const result = priceCart(Array.from({ length: 4 }, () => ({ slug: "sticker-pack", qty: 5 })));
    expect(result.ok).toBe(false);
  });

  it("rejects quantities above stock", () => {
    expect(priceCart([{ slug: "drop-hoodie", qty: 4 }]).ok).toBe(false); // stock 3
  });

  it("rejects unknown products", () => {
    expect(priceCart([{ slug: "nope", qty: 1 }])).toMatchObject({ ok: false, status: 409 });
  });
});
