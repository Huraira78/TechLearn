import { ROUTES } from "@/lib/constants";
import { postJson, type ApiResult } from "@/lib/http";
import type { CartLine } from "@/types";

interface StartCheckoutResponse {
  url: string;
  demo: boolean;
}

/** Client API: create a checkout session for the cart and get the URL to redirect to. */
export function startCheckout(
  lines: readonly CartLine[],
): Promise<ApiResult<StartCheckoutResponse>> {
  return postJson<StartCheckoutResponse>(
    ROUTES.api.checkout,
    { items: lines.map(({ slug, qty }) => ({ slug, qty })) },
    (body) => typeof body.url === "string",
    "Checkout failed",
  );
}
