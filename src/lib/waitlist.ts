const entries = new Set<string>();

/** Store a waitlist email in the in-memory mock. Returns false when it was already present. */
export function addToWaitlist(email: string): boolean {
  if (entries.has(email)) return false;
  entries.add(email);
  return true;
}
