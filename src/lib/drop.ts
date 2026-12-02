import { DROP_HOUR } from "./constants";

/** The next drop time: today at DROP_HOUR local time, or tomorrow if that has passed. */
export function nextDropTime(now: Date = new Date()): Date {
  const drop = new Date(now);
  drop.setHours(DROP_HOUR, 0, 0, 0);
  if (drop.getTime() <= now.getTime()) drop.setDate(drop.getDate() + 1);
  return drop;
}

/** Split a millisecond duration into clock parts (never negative). */
export function splitDuration(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
