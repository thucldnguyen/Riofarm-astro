import { expect, test } from '@playwright/test';

test('Chilean raisins are discoverable and show the posted retail price', async ({ page }) => {
  await page.goto('/products/');
  await page.getByRole('link', { name: /Nho khô Chile ba màu/ }).click();
  await expect(page).toHaveURL(/\/product\/nho-kho-chile\/?$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Nho khô Chile ba màu' })).toBeVisible();
  await expect(page.locator('.product-price-label')).toContainText(/85\.000.*500 g/);
  await expect(page.getByRole('img', { name: 'Hũ nho khô Chile ba màu của Rio Macca', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Hỏi mua qua Zalo' })).toHaveAttribute('href', 'https://zalo.me/0977742047');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://riofarm.vn/product/nho-kho-chile/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth + 1));

  await page.getByRole('link', { name: 'Đọc thông báo về nho khô Chile' }).click();
  await expect(page).toHaveURL(/\/blog\/nho-kho-chile-ba-mau\/?$/);
  await page.getByRole('link', { name: 'Xem sản phẩm nho khô Chile' }).click();
  await expect(page).toHaveURL(/\/product\/nho-kho-chile\/?$/);
});
