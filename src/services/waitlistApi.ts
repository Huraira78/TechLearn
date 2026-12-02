import { ROUTES } from "@/lib/constants";
import { postJson, type ApiResult } from "@/lib/http";

interface JoinWaitlistResponse {
  message: string;
}

/** Client API: add an email to the drop waitlist. */
export function joinWaitlist(email: string): Promise<ApiResult<JoinWaitlistResponse>> {
  return postJson<JoinWaitlistResponse>(
    ROUTES.api.waitlist,
    { email },
    (body) => typeof body.message === "string",
    "Something went wrong",
  );
}
