import { expect, test } from "@playwright/test";

test("add a card, mark it as known, delete it", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Hi, E2E Test User")).toBeVisible();

  // 1. Add a card
  const question = `What is Playwright? (${Date.now()})`;
  await page.getByRole("button", { name: "Create card" }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel("Question").fill(question);
  await form.getByLabel("Answer").fill("A tool for end-to-end tests");
  await form.getByRole("button", { name: "Save" }).click();

  const card = page.getByRole("listitem").filter({ hasText: question });
  await expect(card).toBeVisible();

  // 2. Mark it as known (still known after a reload)
  await card.getByRole("checkbox", { name: "Known" }).click();
  await expect(card.getByRole("checkbox", { name: "Known" })).toBeChecked();
  await page.reload();
  await expect(card.getByRole("checkbox", { name: "Known" })).toBeChecked();

  // 3. Delete it (gone, also after a reload)
  await card.getByRole("button", { name: "Delete card" }).click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Delete" })
    .click();
  await expect(card).toHaveCount(0);
  await page.reload();
  await expect(page.getByText(question)).toHaveCount(0);
});
