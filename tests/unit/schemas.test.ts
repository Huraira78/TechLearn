import { MAX_QTY_PER_ITEM } from "@/lib/constants";
import { checkoutSchema, waitlistSchema } from "@/lib/schemas";

describe("waitlistSchema", () => {
  it("trims and lowercases a valid email", () => {
    expect(waitlistSchema.parse({ email: "  Ada@Uni.EDU " })).toEqual({ email: "ada@uni.edu" });
  });
  it.each(["", "not-an-email", "a@", `${"a".repeat(250)}@x.io`])("rejects %j", (email) => {
    expect(waitlistSchema.safeParse({ email }).success).toBe(false);
  });
  it("rejects missing body", () => {
    expect(waitlistSchema.safeParse(null).success).toBe(false);
  });
});

describe("checkoutSchema", () => {
  it("accepts a valid cart", () => {
    expect(checkoutSchema.safeParse({ items: [{ slug: "ramen-box", qty: 2 }] }).success).toBe(true);
  });
  it.each([
    { items: [] },
    { items: [{ slug: "x", qty: 0 }] },
    { items: [{ slug: "x", qty: 1.5 }] },
    { items: [{ slug: "x", qty: MAX_QTY_PER_ITEM + 1 }] },
    { items: [{ slug: "", qty: 1 }] },
    { items: [{ slug: "x", qty: 1, priceCents: 1 }], extra: true },
  ])("rejects or strips invalid input %#", (input) => {
    const result = checkoutSchema.safeParse(input);
    if (result.success) {
      // Unknown keys such as client prices are stripped, never trusted.
      expect(result.data.items[0]).not.toHaveProperty("priceCents");
    } else {
      expect(result.success).toBe(false);
    }
  });
});
