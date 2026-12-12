import { expect, test, type Page } from '@playwright/test';

// Skip the first-visit boot screen in tests (it is covered separately below).
async function noBoot(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem('rnrc-booted', '1'));
}

test.describe('home', () => {
  for (const [locale, heading, lang] of [
    ['en', 'Research', 'en'],
    ['de', 'Forschung', 'de'],
  ] as const) {
    test(`renders in ${locale.toUpperCase()}`, async ({ page }) => {
      await noBoot(page);
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on(
        'console',
        (m) => m.type() === 'error' && !m.text().includes('/api/track') && errors.push(m.text()),
      );
      await page.goto(`/${locale}`);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'Rohit Nagendra Reddy Chinta',
      );
      await expect(
        page.getByRole('heading', { level: 2, name: new RegExp(heading) }),
      ).toBeVisible();
      await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveCount(1);
      expect(errors).toEqual([]);
    });
  }

  test('/ redirects using Accept-Language', async ({ browser }) => {
    const ctx = await browser.newContext({
      locale: 'de-DE',
      extraHTTPHeaders: { 'accept-language': 'de-DE,de;q=0.9' },
    });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/de$/);
    await ctx.close();
  });

  test('language toggle keeps the current path', async ({ page }) => {
    await noBoot(page);
    await page.goto('/en/privacy');
    await page.getByRole('link', { name: /Deutsch/ }).click();
    await expect(page).toHaveURL(/\/de\/privacy/);
  });

  test('boot sequence shows on first visit and is skippable', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('data-boot', /1|out/);
    await page.keyboard.press('Space');
    await expect(page.locator('html')).not.toHaveAttribute('data-boot', /.+/);
  });

  test('unpublished papers are not served', async ({ request }) => {
    for (const p of [
      '/papers/uav-ma-cvar-ts-icmoce2027-submission.pdf',
      '/papers/sailmcalm-edge-ai-wearable.pdf',
    ]) {
      expect((await request.get(p)).status()).toBe(404);
    }
  });
});

test.describe('terminal', () => {
  test('opens with the keyboard, runs commands and closes on Esc', async ({ page }) => {
    await noBoot(page);
    await page.goto('/en');
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(page.locator('#term-input')).toBeFocused();
    await page.keyboard.type('whoami');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('log')).toContainText('Rohit Nagendra Reddy Chinta');
    await page.keyboard.type('foo');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('log')).toContainText('command not found: foo');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
});

test.describe('contact form', () => {
  test('validates input (browser and server side)', async ({ page }) => {
    await noBoot(page);
    await page.goto('/en#contact');
    await page.fill('#cf-email', 'not-an-email');
    expect(
      await page.locator('#cf-email').evaluate((el: HTMLInputElement) => el.validity.valid),
    ).toBe(false);

    // bypass browser validation to exercise the server action
    await page
      .locator('form:has(#cf-email)')
      .evaluate((f: HTMLFormElement) => (f.noValidate = true));
    await page.fill('#cf-name', 'A');
    await page.click('button[type=submit]');
    await expect(page.locator('#cf-status')).toContainText('check the highlighted fields');
    await expect(page.locator('#cf-email')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#cf-name')).toHaveValue('A'); // input is kept
  });
});

test.describe('admin', () => {
  test('redirects to login when logged out', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/login$/);
    const res = await page.request.get('/api/admin/stats');
    expect(res.status()).toBe(401);
  });
});
