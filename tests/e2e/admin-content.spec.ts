import { expect, test } from "@playwright/test";
import { loginAs } from "./helpers";

test("an editor adds an honour and the public site shows it immediately", async ({ page }) => {
  const title = `E2E honour ${Date.now()}`;
  await loginAs(page, "editor");

  await page.goto("/admin/achievements");
  await page.getByRole("button", { name: "+ Add honour" }).click();

  // The honours list is the last array on this page and new rows append, so the new row is last.
  // (Its summary text changes as fields are filled, so do not locate it by text.)
  const row = page.locator("details").last();
  if (!(await row.evaluate((el) => (el as HTMLDetailsElement).open))) await row.locator("summary").click();
  await row.getByLabel("Year").fill("2099");
  await row.getByLabel("Title").fill(title);
  await row.getByLabel("Competition").fill("E2E Cup");
  await row.getByLabel("Result").fill("Champions");

  await expect(page.getByText("Unsaved changes")).toBeVisible();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText(/^Saved/)).toBeVisible();

  await page.goto("/");
  await expect(page.getByText(title).first()).toBeAttached();
});

test("a viewer sees the editor read-only", async ({ page }) => {
  await loginAs(page, "viewer");
  await page.goto("/admin/achievements");
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "+ Add honour" })).toHaveCount(0);
});

test("an editor adds a committee member, the home page shows it, then removes it", async ({ page }) => {
  const name = `E2E Member ${Date.now()}`;
  await loginAs(page, "editor");

  await page.goto("/admin/committee");
  await expect(page.getByRole("heading", { level: 1, name: "Committee." })).toBeVisible();
  await page.getByRole("button", { name: "+ Add committee member" }).click();

  const row = page.locator("details").last();
  if (!(await row.evaluate((el) => (el as HTMLDetailsElement).open))) await row.locator("summary").click();
  await row.getByLabel("Role").fill("Social secretary");
  await row.getByLabel("Name").fill(name);
  await row.getByLabel("Batch or term").fill("13th Batch");
  await row.getByLabel("What they do").fill("Runs the end-of-season party.");

  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText(/^Saved/)).toBeVisible();

  await page.goto("/");
  const card = page.locator("#club li", { hasText: name });
  await expect(card).toBeAttached();
  await expect(card).toContainText("Social secretary");
  await expect(card).toContainText("13"); // "13th Batch" renders as the big batch numeral

  // Leave the shared test database as it was.
  await page.goto("/admin/committee");
  const added = page.locator("details").last();
  if (!(await added.evaluate((el) => (el as HTMLDetailsElement).open))) await added.locator("summary").click();
  await added.getByRole("button", { name: "Remove" }).click();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText(/^Saved/)).toBeVisible();
  await page.goto("/");
  await expect(page.locator("#club li", { hasText: name })).toHaveCount(0);
});
