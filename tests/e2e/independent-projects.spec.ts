import { test, expect } from "@playwright/test";

for (const slug of ["medequiflow", "runreviq", "job-intake-service"]) {
  test(`${slug} is discoverable from home and links to its source`, async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator(`#independent-work a[href="/work/${slug}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/work/${slug}$`));
    await expect(page.getByRole("link", { name: "View GitHub" })).toHaveAttribute(
      "href",
      `https://github.com/Asritha7/${slug}`,
    );
  });
}

test("MedEquiFlow is discoverable from the hiring overview and links to its release", async ({
  page,
}) => {
  await page.goto("/hiring-managers");
  await page.getByRole("link", { name: /MedEquiFlow/ }).click();
  await expect(page).toHaveURL(/\/work\/medequiflow$/);
  await expect(page.getByRole("link", { name: /Runnable release and evidence/ })).toHaveAttribute(
    "href",
    "https://github.com/Asritha7/medequiflow/releases/tag/v1.0.0",
  );
});
