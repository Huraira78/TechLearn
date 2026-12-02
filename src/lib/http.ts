/** Parse a JSON response body, returning an empty object when the body is not JSON (e.g. an HTML 504). */
export async function readJson<T extends object>(res: Response): Promise<Partial<T>> {
  try {
    return (await res.json()) as Partial<T>;
  } catch {
    return {};
  }
}
