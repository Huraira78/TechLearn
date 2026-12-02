import { addToWaitlist } from "@/data/waitlist";
import { WAITLIST_JOINED_MESSAGE } from "@/lib/constants";
import type { ServiceResult } from "@/types";

/**
 * Add an email to the drop waitlist. Always returns the same message whether or not the email was
 * already listed, so the endpoint cannot be used to probe who has signed up.
 */
export function joinWaitlist(email: string): ServiceResult<{ message: string }> {
  addToWaitlist(email);
  return { ok: true, data: { message: WAITLIST_JOINED_MESSAGE } };
}
