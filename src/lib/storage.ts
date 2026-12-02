import { logWarn } from "./logger";

/** Read a localStorage value; returns null (and logs) when storage is unavailable. */
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    logWarn(`storage:read:${key}`, error);
    return null;
  }
}

/** Write a localStorage value; logs and continues when storage is unavailable (e.g. private mode). */
export function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    logWarn(`storage:write:${key}`, error);
  }
}
