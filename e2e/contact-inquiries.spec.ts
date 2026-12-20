import { expect, test } from '@playwright/test';

for (const [url, formName] of [['/', 'home-contact'], ['/contact-us/', 'contact-us']] as const) {
  test(`${formName} uses its actual form and keeps failed values for retry`, async ({ page, baseURL }) => {
    // Deterministic arithmetic in the local test fixture. All POSTs stay mocked.
    await page.addInitScript(() => { Math.random = () => 0; });
    let posts = 0;
    await page.route(new URL('/', baseURL).href, async route => {
      if (route.request().method() !== 'POST') return route.continue();
      posts++;
      expect(new URLSearchParams(route.request().postData() ?? '').get('form-name')).toBe(formName);
      await route.fulfill({ status: posts === 1 ? 503 : 200, body: '' });
    });
    await page.goto(url);
    await expect(page.locator('#contact-form')).toHaveCount(1);
    const form = page.locator('form#contact-form');
    await form.getByLabel('Họ và Tên *', { exact: true }).fill('Local test only');
    await form.getByLabel('Số điện thoại *', { exact: true }).fill('0900000000');
    const answer = form.getByLabel(/Xác nhận bạn không phải là robot/);
    await answer.fill('0');
    page.on('dialog', dialog => dialog.accept());
    const submit = form.getByRole('button', { name: 'Liên Hệ', exact: true });
    await submit.click();
    await expect.poll(() => posts).toBe(1);
    await expect(submit).toBeEnabled();
    await expect(form.locator('#form-success')).not.toBeVisible();
    await expect(form.getByLabel('Họ và Tên *', { exact: true })).toHaveValue('Local test only');
    await submit.click();
    await expect(form.locator('#form-success')).toBeVisible();
    expect(posts).toBe(2);
  });
}
