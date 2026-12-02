"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/Input";
import { EMAIL_ERROR, ROUTES } from "@/lib/constants";
import { postJson } from "@/lib/http";
import styles from "./WaitlistForm.module.scss";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; message: string };

// Quick client-side hint only; the route handler's zod schema is the real validator.
const LOOKS_LIKE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!LOOKS_LIKE_EMAIL.test(email)) {
      setStatus({ kind: "error", message: EMAIL_ERROR });
      return;
    }
    setStatus({ kind: "loading" });
    const result = await postJson<{ message: string }>(
      ROUTES.api.waitlist,
      { email },
      "Something went wrong",
    );
    setStatus(
      result.ok
        ? { kind: "done", message: result.data.message ?? "You're on the list!" }
        : { kind: "error", message: result.error },
    );
  }

  if (status.kind === "done") {
    return (
      <p className={styles.success} role="status">
        🎉 {status.message}
      </p>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
      noValidate
      aria-label="Join the drop waitlist"
    >
      <Input
        name="email"
        type="email"
        label="Email address"
        hideLabel
        placeholder="you@university.edu"
        autoComplete="email"
        required
        error={status.kind === "error" ? status.message : undefined}
        className={styles.input}
      />
      <Button type="submit" variant="accent" disabled={status.kind === "loading"}>
        {status.kind === "loading" ? "Joining…" : "Get early access"}
      </Button>
    </form>
  );
}
