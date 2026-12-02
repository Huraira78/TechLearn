const entries = new Set<string>();

/** Store a waitlist email in the in-memory mock (idempotent). */
export function addToWaitlist(email: string): void {
  entries.add(email);
}
