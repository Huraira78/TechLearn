import { NextResponse } from "next/server";
import type { z } from "zod";
import type { ServiceResult } from "@/types";
import { clientIp, createRateLimiter } from "./rateLimit";

/** Rate-limit a request by client IP; returns a 429 response when over the limit, otherwise null. */
export function rateLimitGuard(options: { max: number; windowMs: number }, message: string) {
  const limit = createRateLimiter(options);
  return (request: Request): NextResponse | null => {
    const { ok, retryAfterSec } = limit(clientIp(request.headers));
    return ok
      ? null
      : NextResponse.json(
          { error: message },
          { status: 429, headers: { "Retry-After": String(retryAfterSec) } },
        );
  };
}

/** Parse and validate a JSON request body; on failure returns a 400 response with the first issue. */
export async function parseBody<S extends z.ZodType>(
  request: Request,
  schema: S,
): Promise<{ data: z.infer<S> } | { response: NextResponse }> {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  return parsed.success
    ? { data: parsed.data }
    : {
        response: NextResponse.json(
          { error: parsed.error.issues[0]?.message ?? "Invalid request" },
          { status: 400 },
        ),
      };
}

/** Map a ServiceResult to a JSON response: data on success, `{ error }` with the service's status otherwise. */
export function toResponse<T>(result: ServiceResult<T>, successStatus = 200): NextResponse {
  return result.ok
    ? NextResponse.json(result.data, { status: successStatus })
    : NextResponse.json({ error: result.error }, { status: result.status });
}
