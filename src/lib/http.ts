/** Parse a JSON response body, returning an empty object when the body is not JSON (e.g. an HTML 504). */
async function readJson<T extends object>(res: Response): Promise<Partial<T>> {
  try {
    return (await res.json()) as Partial<T>;
  } catch {
    return {};
  }
}

/** POST JSON and return either the parsed body or a readable error message. */
export async function postJson<T extends object>(
  url: string,
  body: unknown,
  fallbackError: string,
): Promise<{ ok: true; data: Partial<T> } | { ok: false; error: string }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await readJson<T & { error: string }>(res);
    return res.ok ? { ok: true, data } : { ok: false, error: data.error ?? fallbackError };
  } catch {
    return { ok: false, error: "Network error. Try again." };
  }
}
