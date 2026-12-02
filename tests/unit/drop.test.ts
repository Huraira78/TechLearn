import { DROP_HOUR } from "@/lib/constants";
import { nextDropTime, splitDuration } from "@/lib/drop";

describe("nextDropTime", () => {
  it("is today when before the drop hour", () => {
    const now = new Date(2026, 0, 10, DROP_HOUR - 1, 30);
    expect(nextDropTime(now)).toEqual(new Date(2026, 0, 10, DROP_HOUR, 0, 0, 0));
  });
  it("rolls to tomorrow at or after the drop hour", () => {
    const now = new Date(2026, 0, 10, DROP_HOUR, 0, 0, 0);
    expect(nextDropTime(now)).toEqual(new Date(2026, 0, 11, DROP_HOUR, 0, 0, 0));
  });
});

describe("splitDuration", () => {
  it("splits ms into h/m/s and never goes negative", () => {
    expect(splitDuration((3 * 3600 + 4 * 60 + 5) * 1000)).toEqual({
      hours: 3,
      minutes: 4,
      seconds: 5,
    });
    expect(splitDuration(-500)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
  });
});
