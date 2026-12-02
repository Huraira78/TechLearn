import { expect, test } from "@playwright/test";

test("browse → add to cart → persist → demo checkout", async ({ page }) => {
  await page.goto("/store");
  await expect(page.getByRole("heading", { name: "Live deals" })).toBeVisible();

  await page.getByRole("button", { name: "Tech", exact: true }).click();
  await expect(page.getByTestId("product-card")).toHaveCount(3);

  await page.getByRole("button", { name: "Add Hush Buds Pro to cart" }).click();
  const drawer = page.getByRole("dialog", { name: "Your cart" });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByTestId("cart-subtotal")).toHaveText("$79.00");

  await drawer.getByRole("button", { name: "Increase quantity of Hush Buds Pro" }).click();
  await expect(drawer.getByTestId("cart-subtotal")).toHaveText("$158.00");

  // Cart survives a reload via localStorage.
  await page.reload();
  await page.getByTestId("cart-button").click();
  await expect(drawer.getByTestId("cart-line")).toHaveCount(1);
  await expect(drawer.getByTestId("cart-subtotal")).toHaveText("$158.00");

  await drawer.getByRole("button", { name: "Checkout" }).click();
  await expect(page).toHaveURL(/\/checkout\/success\?demo=1/);
  await expect(page.getByRole("heading", { name: /You secured the drop/ })).toBeVisible();
  await expect(page.getByText("Demo checkout, no payment taken")).toBeVisible();
  await expect(page.getByTestId("cart-button")).toHaveAccessibleName("Open cart, 0 items");
});

test("product page renders and unknown products 404", async ({ page }) => {
  await page.goto("/store/ramen-box");
  await expect(page.getByRole("heading", { level: 1, name: "Midnight Ramen Box" })).toBeVisible();
  const res = await page.goto("/store/does-not-exist");
  expect(res?.status()).toBe(404);
});

test("success page does not confirm an unpaid order", async ({ page }) => {
  await page.goto("/checkout/success");
  await expect(page.getByRole("heading", { name: /couldn.t confirm/ })).toBeVisible();
});

test("theme follows the system and the toggle persists", async ({ page }, testInfo) => {
  await page.goto("/");
  const startDark = testInfo.project.use.colorScheme === "dark";
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const initial = await bg();
  expect(initial).toBe(startDark ? "rgb(14, 12, 22)" : "rgb(247, 246, 251)");

  await page.getByRole("button", { name: /Switch to (light|dark) mode/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", startDark ? "light" : "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", startDark ? "light" : "dark");
  expect(await bg()).not.toBe(initial);
});
