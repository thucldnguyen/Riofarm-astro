import { test, expect } from '@playwright/test';

test.describe('Cart & Checkout flow', () => {
  test('add to cart from product page then checkout', async ({ page }) => {
    await page.goto('/product/macca');

    await page.locator('#qty').fill('2');
    await page.locator('#add-to-cart').click();
    await expect(page.locator('#cart-feedback')).toContainText('Đã thêm 2 sản phẩm');

    await page.goto('/cart');
    await expect(page.locator('main section h1').first()).toContainText('Giỏ hàng');
    await expect(page.getByRole('heading', { name: 'Hạt macadamia sấy cao cấp' })).toBeVisible();
    await expect(page.locator('#cart-total')).toContainText('Liên hệ');

    await page.locator('#checkout-btn').click();
    await expect(page).toHaveURL(/\/checkout/);
    await expect(page.locator('#checkout-items')).toContainText('Hạt macadamia sấy cao cấp × 2');

    await expect(page.getByLabel('Tin nhắn để gửi qua Zalo')).toHaveValue(/Hạt macadamia sấy cao cấp × 2/);
    await expect(page.getByRole('link', { name: 'Mở Zalo', exact: true })).toHaveAttribute('href', 'https://zalo.me/0977742047');
    await expect(page.locator('main form')).toHaveCount(0);
    await page.getByRole('button', { name: 'Sao chép tin nhắn' }).click();
    await expect(page.getByRole('status')).toContainText(/Đã sao chép|Hãy sao chép/);
    await page.getByRole('link', { name: 'Về giỏ hàng' }).click();
    await expect(page.getByRole('spinbutton', { name: 'Số lượng Hạt macadamia sấy cao cấp' })).toHaveValue('2');
  });

  test('inquire button opens Zalo handoff with item in cart', async ({ page }) => {
    await page.goto('/product/mix-nuts');
    await page.locator('#buy-now').click();
    await expect(page).toHaveURL(/\/checkout/);
    await expect(page.locator('#checkout-items')).toContainText('Hạt mix');
  });
});
