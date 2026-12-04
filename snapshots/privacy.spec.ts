import { expect, test, type Page } from '@playwright/test';

const stored = (page: Page) =>
  page.evaluate(() => localStorage.getItem('privacy-choices'));

test.describe('privacy choices banner', () => {
  // Start with nothing saved, like a first visit.
  test.use({ storageState: { cookies: [], origins: [] } });

  const banner = (page: Page) =>
    page.getByRole('region', { name: 'Privacy choices' });

  test('asks on a first visit and stores nothing before a choice', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
    expect(await stored(page)).toBeNull();
    expect(
      await page.evaluate(() => sessionStorage.getItem('sentryReplaySession')),
    ).toBeNull();
  });

  test('"No thanks" is remembered and keeps replay off', async ({ page }) => {
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'No thanks' }).click();
    await expect(banner(page)).toBeHidden();
    expect(JSON.parse((await stored(page))!)).toEqual({
      monitoring: true,
      replay: false,
    });
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(banner(page)).toBeHidden();
  });

  test('"Allow replays" stores consent', async ({ page }) => {
    await page.goto('/about');
    await banner(page).getByRole('button', { name: 'Allow replays' }).click();
    await expect(banner(page)).toBeHidden();
    expect(JSON.parse((await stored(page))!)).toEqual({
      monitoring: true,
      replay: true,
    });
  });

  test('consent can be withdrawn from the footer', async ({ page }) => {
    await page.goto('/contact');
    await banner(page).getByRole('button', { name: 'Allow replays' }).click();
    await page.getByRole('button', { name: 'Privacy settings' }).click();
    await expect(banner(page)).toBeVisible();
    await expect(banner(page)).toBeFocused();

    const replay = banner(page).getByRole('checkbox', {
      name: 'Session replay',
    });
    const monitoring = banner(page).getByRole('checkbox', {
      name: 'Error and performance monitoring',
    });
    await expect(replay).toBeChecked();
    await expect(
      banner(page).getByRole('checkbox', { name: 'Strictly necessary' }),
    ).toBeDisabled();

    // Replay needs monitoring: switching monitoring off disables it too.
    await monitoring.uncheck();
    await expect(replay).toBeDisabled();
    await expect(replay).not.toBeChecked();
    await banner(page).getByRole('button', { name: 'Save choices' }).click();
    await expect(banner(page)).toBeHidden();
    expect(JSON.parse((await stored(page))!)).toEqual({
      monitoring: false,
      replay: false,
    });
  });
});
