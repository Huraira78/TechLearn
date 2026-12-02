import { NextResponse } from "next/server";
import { parseBody, rateLimitGuard } from "@/lib/api";
import { WAITLIST_RATE_LIMIT } from "@/lib/constants";
import { waitlistSchema } from "@/lib/schemas";
import { addToWaitlist } from "@/lib/waitlist";

const guard = rateLimitGuard(WAITLIST_RATE_LIMIT, "Too many attempts. Try again in a minute.");

export async function POST(request: Request) {
  const limited = guard(request);
  if (limited) return limited;

  const body = await parseBody(request, waitlistSchema);
  if ("response" in body) return body.response;

  // Same response whether or not the email was already listed, so the endpoint can't probe sign-ups.
  addToWaitlist(body.data.email);
  return NextResponse.json(
    { message: "You're on the list! We'll ping you before the drop." },
    { status: 202 },
  );
}
