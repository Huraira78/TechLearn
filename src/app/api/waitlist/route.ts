import { parseBody, rateLimitGuard, toResponse } from "@/lib/api";
import { WAITLIST_RATE_LIMIT } from "@/lib/constants";
import { waitlistSchema } from "@/lib/schemas";
import { joinWaitlist } from "@/server/services/waitlistService";

const HTTP_ACCEPTED = 202;
const guard = rateLimitGuard(WAITLIST_RATE_LIMIT, "Too many attempts. Try again in a minute.");

export async function POST(request: Request) {
  const limited = guard(request);
  if (limited) return limited;

  const body = await parseBody(request, waitlistSchema);
  if ("response" in body) return body.response;

  return toResponse(joinWaitlist(body.data.email), HTTP_ACCEPTED);
}
