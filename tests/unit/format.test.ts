import { formatPrice, percentOff } from "@/lib/format";

describe("formatPrice", () => {
  it("formats integer cents as USD", () => {
    expect(formatPrice(1999)).toBe("$19.99");
    expect(formatPrice(0)).toBe("$0.00");
    expect(formatPrice(123456)).toBe("$1,234.56");
  });
});

describe("percentOff", () => {
  it("returns the rounded discount", () => {
    expect(percentOff(2000, 1500)).toBe(25);
  });
  it("returns 0 when there is no discount or bad input", () => {
    expect(percentOff(1000, 1000)).toBe(0);
    expect(percentOff(0, 0)).toBe(0);
  });
});
