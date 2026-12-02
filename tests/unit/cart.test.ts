import { cartCount, cartReducer, cartSubtotal, type CartState } from "@/lib/cart";
import { MAX_QTY_PER_ITEM } from "@/lib/constants";

const empty: CartState = [];

describe("cartReducer", () => {
  it("adds a new line and increments an existing one", () => {
    let s = cartReducer(empty, { type: "add", slug: "a" });
    s = cartReducer(s, { type: "add", slug: "a", qty: 2 });
    s = cartReducer(s, { type: "add", slug: "b" });
    expect(s).toEqual([
      { slug: "a", qty: 3 },
      { slug: "b", qty: 1 },
    ]);
  });

  it("clamps to stock and to MAX_QTY_PER_ITEM", () => {
    expect(cartReducer(empty, { type: "add", slug: "a", qty: 10, max: 3 })).toEqual([
      { slug: "a", qty: 3 },
    ]);
    expect(cartReducer(empty, { type: "add", slug: "a", qty: 99 })).toEqual([
      { slug: "a", qty: MAX_QTY_PER_ITEM },
    ]);
  });

  it("does not add sold-out items", () => {
    expect(cartReducer(empty, { type: "add", slug: "a", max: 0 })).toEqual([]);
  });

  it("setQty updates, and zero removes the line", () => {
    const s: CartState = [{ slug: "a", qty: 2 }];
    expect(cartReducer(s, { type: "setQty", slug: "a", qty: 4 })).toEqual([{ slug: "a", qty: 4 }]);
    expect(cartReducer(s, { type: "setQty", slug: "a", qty: 0 })).toEqual([]);
  });

  it("removes and clears", () => {
    const s: CartState = [
      { slug: "a", qty: 1 },
      { slug: "b", qty: 1 },
    ];
    expect(cartReducer(s, { type: "remove", slug: "a" })).toEqual([{ slug: "b", qty: 1 }]);
    expect(cartReducer(s, { type: "clear" })).toEqual([]);
  });

  it("does not mutate the previous state", () => {
    const s: CartState = Object.freeze([Object.freeze({ slug: "a", qty: 1 })]);
    expect(() => cartReducer(s, { type: "add", slug: "a" })).not.toThrow();
    expect(s).toEqual([{ slug: "a", qty: 1 }]);
  });

  it("hydrate sanitises untrusted storage data", () => {
    const stockOf = (slug: string) => ({ a: 2, b: 10 })[slug];
    const lines = [
      { slug: "a", qty: 5 },
      { slug: "b", qty: "x" },
      { slug: "gone", qty: 1 },
      null,
      { slug: "b", qty: 1.9 },
    ];
    expect(cartReducer(empty, { type: "hydrate", lines, stockOf })).toEqual([
      { slug: "a", qty: 2 },
      { slug: "b", qty: 1 },
    ]);
    expect(cartReducer(empty, { type: "hydrate", lines: "garbage" })).toEqual([]);
  });
});

describe("cart selectors", () => {
  const s: CartState = [
    { slug: "a", qty: 2 },
    { slug: "b", qty: 3 },
  ];
  it("counts items", () => expect(cartCount(s)).toBe(5));
  it("computes subtotal from a trusted price lookup, ignoring unknown slugs", () => {
    const prices: Record<string, number> = { a: 1000 };
    expect(cartSubtotal(s, (slug) => prices[slug])).toBe(2000);
  });
});
