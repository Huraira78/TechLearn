import { NextResponse } from "next/server";
import { WAITLIST_RATE_LIMIT } from "@/lib/constants";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import { waitlistSchema } from "@/lib/schemas";
import { addToWaitlist } from "@/lib/waitlist";

const limit = createRateLimiter(WAITLIST_RATE_LIMIT);

export async function POST(request: Request) {
  const { ok, retryAfterSec } = limit(clientIp(request.headers));
  if (!ok) {
    return NextResponse.json(
      { error: "Too many attempts. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(retryAfterSec) } },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request" },
      { status: 400 },
    );
  }

  // Same response whether or not the email was already listed, so the endpoint can't be used to probe sign-ups.
  addToWaitlist(parsed.data.email);
  return NextResponse.json(
    { message: "You're on the list! We'll ping you before the drop." },
    { status: 202 },
  );
}
