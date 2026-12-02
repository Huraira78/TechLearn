import { expect, test } from "@playwright/test";

test("waitlist validates and accepts an email", async ({ page }, testInfo) => {
  await page.goto("/");
  const form = page.getByRole("form", { name: "Join the drop waitlist" });
  const email = form.getByLabel("Email address");

  await email.fill("not-an-email");
  await form.getByRole("button", { name: "Get early access" }).click();
  await expect(form.getByText("Enter a valid email address")).toBeVisible();
  await expect(email).toHaveAttribute("aria-invalid", "true");

  await email.fill(`student-${testInfo.project.name}-${Date.now()}@uni.edu`);
  await form.getByRole("button", { name: "Get early access" }).click();
  await expect(page.getByRole("status")).toContainText("You're on the list");
});

test("countdown ticks on the client", async ({ page }) => {
  await page.goto("/");
  const timer = page.getByRole("timer");
  await expect(timer).not.toContainText("--");
  const first = await timer.innerText();
  await expect.poll(() => timer.innerText(), { timeout: 3000 }).not.toBe(first);
});

test("waitlist API rejects bad input", async ({ request }) => {
  const res = await request.post("/api/waitlist", { data: { email: "nope" } });
  expect(res.status()).toBe(400);
});
