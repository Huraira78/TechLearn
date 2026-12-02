import { parseBody, rateLimitGuard, toResponse } from "@/lib/api";
import { CHECKOUT_RATE_LIMIT } from "@/lib/constants";
import { checkoutSchema } from "@/lib/schemas";
import { startCheckout } from "@/server/services/checkoutService";

const guard = rateLimitGuard(
  CHECKOUT_RATE_LIMIT,
  "Too many checkout attempts. Slow down a little.",
);

export async function POST(request: Request) {
  const limited = guard(request);
  if (limited) return limited;

  const body = await parseBody(request, checkoutSchema);
  if ("response" in body) return body.response;

  return toResponse(await startCheckout(body.data.items));
}
