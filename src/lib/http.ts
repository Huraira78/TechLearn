import { logError } from "./logger";

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

const NETWORK_ERROR = "Network error. Try again.";

async function readJson(res: Response): Promise<Record<string, unknown>> {
  try {
    return (await res.json()) as Record<string, unknown>;
  } catch (error) {
    logError(`http:parse:${res.url}`, error);
    return {};
  }
}

/**
 * POST JSON and return a typed result. `isData` narrows the success body; anything else becomes a
 * readable error, so callers never see raw parser or network exceptions.
 */
export async function postJson<T>(
  url: string,
  body: unknown,
  isData: (value: Record<string, unknown>) => boolean,
  fallbackError: string,
): Promise<ApiResult<T>> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch (error) {
    logError(`http:post:${url}`, error);
    return { ok: false, error: NETWORK_ERROR };
  }
  const json = await readJson(res);
  if (res.ok && isData(json)) return { ok: true, data: json as T };
  return { ok: false, error: typeof json.error === "string" ? json.error : fallbackError };
}
