import { expect, test } from "@playwright/test";
import { existsSync } from "node:fs";

test("opens the image compressor from its guide page", async ({ page }) => {
  await page.goto("/image-compressor");
  await expect(page.locator('input[type="file"]')).toHaveCount(1);
  await expect(page.locator('input[type="file"]'))
    .toHaveAttribute("accept", expect.stringContaining("image/jpeg"));
  await expect(page.getByRole("heading", { name: /Reduce Image Size|이미지 용량 줄이기/ }))
    .toBeVisible();
});

test("opens the image resizer directly from its guide page", async ({ page }) => {
  await page.goto("/image-resizer");
  await expect(page.locator('input[type="file"]')).toHaveCount(1);
  await expect(page.locator('input[type="file"]'))
    .toHaveAttribute("accept", expect.stringContaining("image/jpeg"));
  await expect(page.getByRole("heading", { level: 1, name: /Image Resizer|이미지 크기 조절/ }))
    .toBeVisible();
});

test("opens the image editor directly from its guide page", async ({ page }) => {
  await page.goto("/image-editor");
  await expect(page.locator('input[type="file"]')).toHaveCount(1);
  await expect(page.locator('input[type="file"]'))
    .toHaveAttribute("accept", expect.stringContaining("image/jpeg"));
  await expect(page.getByRole("heading", { level: 1, name: /Image Editor|이미지 편집/ }))
    .toBeVisible();
});

test("generates and downloads a QR code as qr-code.png", async ({ page }, testInfo) => {
  await page.goto("/");

  await page.getByRole("button", { name: /QR (코드|Code)/ }).click();
  await page.locator("textarea").fill("https://example.com");

  await expect(page.locator("canvas")).toBeVisible();

  const downloadButton = page.getByRole("button", {
    name: /(?:QR 코드 다운로드|Download QR Code)/,
  });
  await expect(downloadButton).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  await downloadButton.click();
  const download = await downloadPromise;
  const downloadPath = testInfo.outputPath(download.suggestedFilename());
  await download.saveAs(downloadPath);

  expect(download.suggestedFilename()).toBe("qr-code.png");
  expect(existsSync(downloadPath)).toBe(true);
});
