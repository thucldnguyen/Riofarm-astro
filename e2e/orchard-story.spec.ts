import { expect, test } from '@playwright/test';

test('hero curves into an inline frame without changing its height', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const hero = page.locator('[data-orchard-hero]');
  const initial = await hero.evaluate((element) => element.getBoundingClientRect().height);
  expect(initial).toBeGreaterThan((page.viewportSize()?.height ?? 800) * .85);
  await expect(page.locator('body')).not.toHaveAttribute('data-orchard-solid');
  await page.evaluate(() => window.scrollTo(0, 275));
  await expect.poll(() => hero.evaluate((element) => parseFloat(element.style.getPropertyValue('--hero-cut')))).toBeGreaterThan(0);
  expect(await hero.evaluate((element) => element.getBoundingClientRect().height)).toBe(initial);
  await page.locator('#ve-chung-toi').scrollIntoViewIfNeeded();
  await expect(page.locator('body')).toHaveAttribute('data-orchard-solid', '');
});

test('signature stage advances through exactly three chapters or uses inline images', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const story = page.locator('#hanh-trinh-macca');
  const chapters = story.locator('[data-chapter-step]');
  await expect(chapters).toHaveCount(3);
  if (info.project.name === 'chromium') {
    await expect(story).toHaveAttribute('data-sticky-chapters', '');
    for (let i = 0; i < 3; ++i) {
      await chapters.nth(i).evaluate((node) => window.scrollTo(0, scrollY + node.getBoundingClientRect().top - innerHeight * .32));
      await expect(story.locator('[data-stage-index]')).toHaveText(`0${i + 1} / 03`);
      await expect(story.locator('[data-chapter-frame]').nth(i)).toHaveClass(/is-current/);
    }
  } else {
    await expect(story.locator('.orchard-stage')).not.toBeVisible();
    for (let i = 0; i < 3; ++i) await expect(chapters.nth(i).locator('img')).toBeVisible();
  }
  await expect(chapters.last().getByRole('link')).toHaveAttribute('href', '/product/macca/');
});

test('video is click-to-load and releases its frame when closed', async ({ page }) => {
  await page.route('https://www.youtube-nocookie.com/**', route => route.fulfill({ status: 200, body: 'Video test' }));
  await page.goto('/');
  await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);
  await page.locator('[data-orchard-film]').click();
  const dialog = page.getByRole('dialog', { name: 'Rio Macca - Hạt macadamia Lâm Hà' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('iframe')).toHaveAttribute('src', /youtu.*BUKddHPS3pk/);
  await dialog.getByRole('button', { name: 'Đóng video' }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);
  await expect(page.locator('[data-orchard-film]')).toBeFocused();
});

test('all existing products and all six testimonials stay accessible', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('.orchard-home #san-pham a.product-collection-item');
  await expect(cards).toHaveCount(10);
  const paths = await cards.evaluateAll(links => links.map(link => link.getAttribute('href')));
  expect(new Set(paths).size).toBe(10);
  await expect(page.locator('.orchard-review')).toHaveCount(6);
  await page.getByRole('button', { name: 'Nhận xét tiếp theo' }).click();
  await expect(page.locator('[data-review-status]')).toHaveText('02 / 06');
  await page.getByRole('button', { name: 'Nhận xét trước' }).click();
  await expect(page.locator('[data-review-status]')).toHaveText('01 / 06');
});
