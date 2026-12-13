import { expect, test } from "@playwright/test";

const onePixelPng = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC",
  "base64",
);

test("converts and downloads an image directly from the Korean SEO guide", async ({ page }, testInfo) => {
  await page.addInitScript(() => {
    localStorage.setItem("image-converter-lang", "ko");
  });
  await page.goto("/image-converter");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "이미지 선택하기" })).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath("image-converter-ko.png"),
    fullPage: true,
  });

  await page.locator('input[type="file"]').setInputFiles({
    name: "tiny-source.png",
    mimeType: "image/png",
    buffer: onePixelPng,
  });

  await expect(page.getByText("tiny-source.png")).toBeVisible();
  await expect(page.getByText("1 × 1 px")).toBeVisible();
  await page.getByLabel("변환 형식").selectOption("png");
  await page.getByRole("button", { name: "이미지 변환하기" }).click();

  await expect(page.getByText("변환이 완료되었습니다.")).toBeVisible();
  await expect(page.getByRole("img", { name: "변환 후" })).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "변환된 이미지 다운로드" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("tiny-source.png");

  await page.getByRole("button", { name: "다른 이미지 변환하기" }).click();
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByRole("button", { name: "Select Image" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.screenshot({
    path: testInfo.outputPath("image-converter-en.png"),
    fullPage: true,
  });
});

test("shows a clear error for an unsupported file", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("image-converter-lang", "en");
  });
  await page.goto("/image-converter");

  await page.locator('input[type="file"]').setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("not an image"),
  });

  await expect(page.getByRole("alert")).toContainText("Unsupported image format");
});
