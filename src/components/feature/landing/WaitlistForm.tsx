"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/Input";
import { ROUTES } from "@/lib/constants";
import { readJson } from "@/lib/http";
import { waitlistSchema } from "@/lib/schemas";
import styles from "./WaitlistForm.module.scss";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; message: string };

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = waitlistSchema.safeParse({
      email: new FormData(event.currentTarget).get("email"),
    });
    if (!parsed.success) {
      setStatus({ kind: "error", message: parsed.error.issues[0]?.message ?? "Invalid email" });
      return;
    }
    setStatus({ kind: "loading" });
    try {
      const res = await fetch(ROUTES.api.waitlist, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await readJson<{ message: string; error: string }>(res);
      setStatus(
        res.ok
          ? { kind: "done", message: data.message ?? "You're on the list!" }
          : { kind: "error", message: data.error ?? "Something went wrong" },
      );
    } catch {
      setStatus({ kind: "error", message: "Network error. Try again." });
    }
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
