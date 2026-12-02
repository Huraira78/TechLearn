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

  const isNew = addToWaitlist(parsed.data.email);
  return NextResponse.json(
    {
      message: isNew
        ? "You're on the list! We'll ping you before the drop."
        : "You're already on the list.",
    },
    { status: isNew ? 201 : 200 },
  );
}
