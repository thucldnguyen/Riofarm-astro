import { expect, test } from '@playwright/test';

test('switches between the three homepages, with self-canonical and reciprocal alternate links', async ({ page }) => {
  const switcher = page.locator('.language-switcher');
  const trigger = switcher.locator('summary');
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(switcher.getByRole('link', { name: 'English' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(switcher.getByRole('link', { name: 'English' })).not.toBeVisible();
  await trigger.click();
  await switcher.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('main')).toContainText('Farm produce from Vietnam’s Central Highlands');
  await expect(page.locator('.locale-collection')).toContainText('Browse all products (Vietnamese)');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://riofarm.vn/en/');
  await expect(page.locator('link[hreflang="vi"]')).toHaveAttribute('href', 'https://riofarm.vn/');
  await expect(page.locator('link[hreflang="ko"]')).toHaveAttribute('href', 'https://riofarm.vn/ko/');
  await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', 'https://riofarm.vn/');
  await trigger.click();
  await switcher.getByRole('link', { name: '한국어' }).click();
  await expect(page).toHaveURL(/\/ko\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko');
  await expect(page.locator('main')).toContainText('베트남 중부 고원의 농산물');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://riofarm.vn/ko/');
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://riofarm.vn/en/');
  const viewport = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    visible: document.documentElement.clientWidth,
  }));
  expect(viewport.scroll).toBeLessThanOrEqual(viewport.visible);
  await trigger.click();
  await switcher.getByRole('link', { name: 'Tiếng Việt' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
});

test('keeps catalog on its original route and labels the Vietnamese fallback', async ({ page }) => {
  await page.goto('/en/');
  await page.locator('.locale-collection').getByRole('link', { name: 'Browse all products (Vietnamese)' }).click();
  await expect(page).toHaveURL(/\/products\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
  const switcher = page.locator('.language-switcher');
  await switcher.locator('summary').click();
  await expect(switcher).toContainText('Trang này hiện chỉ có tiếng Việt.');
  await expect(switcher.getByRole('link', { name: '한국어' })).toHaveAttribute('href', '/ko/');
});
