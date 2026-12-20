import { expect, test } from '@playwright/test';

test('farm gallery opens the existing photograph and restores focus', async ({ page }) => {
  await page.goto('/');
  const original = page.locator('#social-grid a').first();
  await original.click();
  const dialog = page.getByRole('dialog', { name: 'Cơ sở Rio Macca' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('img', { name: 'Cơ sở Rio Macca' })).toHaveAttribute('src', /\/social\/coso2\.jpeg$/);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(original).toBeFocused();
  await original.click();
  await dialog.getByRole('button', { name: 'Đóng', exact: true }).click();
  await expect(dialog).not.toBeVisible();
});

test('no-motion preference leaves the existing hero and product links usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const hero = page.locator('.orchard-hero');
  await expect(hero.getByRole('heading', { name: 'Rio Macca Lâm Hà' })).toBeVisible();
  await expect(hero.locator('.hero-mask').first().locator('span')).toHaveCSS('animation-name', 'none');
  await hero.getByRole('link', { name: 'Khám phá sản phẩm' }).click();
  await expect(page).toHaveURL(/#san-pham$/);
  await expect(page.locator('#san-pham').getByRole('heading', { name: 'Sản Phẩm' })).toBeVisible();
  await expect(page.locator('.product-collection-item')).toHaveCount(10);
});

test('key storefront routes fit the viewport', async ({ page }) => {
  for (const path of ['/', '/products/', '/product/macca/', '/blog/', '/blog/khoi-nghiep-rio-macca/', '/contact-us/', '/cart/', '/checkout/']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBeTruthy();
  }
});

test('cart drawer is keyboard accessible and closes with Escape', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Mở giỏ hàng' });
  const drawer = page.getByRole('region', { name: 'Giỏ hàng của tôi' });
  await expect(drawer).toHaveCount(0);
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(drawer).toBeVisible();
  await expect(drawer.getByRole('button', { name: 'Đóng', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(drawer).toHaveCount(0);
});
