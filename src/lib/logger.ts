/** Central error logger. Every caught error goes through here with a context tag like "checkout". */
export function logError(context: string, error: unknown): void {
  console.error(`[${context}]`, error);
}

/** Non-fatal problems that were handled with a fallback (e.g. storage unavailable). */
export function logWarn(context: string, error: unknown): void {
  console.warn(`[${context}]`, error);
}
