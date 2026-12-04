import { expect, test, type Page } from '@playwright/test';
import { org } from '../src/lib/org';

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

test('privacy policy names the controller and the DPO', async ({ page }) => {
  await page.goto('/privacy');
  const main = page.getByRole('main');
  await expect(
    main.getByRole('heading', { level: 1, name: 'Privacy policy' }),
  ).toBeVisible();
  await expect(main).toContainText('Version 1.0 · Effective 4 December 2026');
  await expect(main).toContainText(org.legalName);
  for (const n of [1, 3, 4, 8, 10]) {
    await expect(
      main.getByRole('heading', { level: 2, name: new RegExp(`^${n}\\. `) }),
    ).toBeVisible();
  }
  const dpo = main.getByRole('link', { name: org.dpo.policyEmail });
  await expect(dpo.first()).toHaveAttribute(
    'href',
    `mailto:${org.dpo.policyEmail}`,
  );
  await expect(
    main.getByRole('link', { name: org.email, exact: true }),
  ).toHaveAttribute('href', `mailto:${org.email}`);
});

test('every page links to the policy and the DPO', async ({ page }) => {
  for (const route of ['/', '/about', '/contact', '/privacy']) {
    await page.goto(route);
    const footer = page.getByRole('contentinfo');
    await expect(
      footer.getByRole('link', { name: 'Privacy', exact: true }),
    ).toHaveAttribute('href', '/privacy');
    await expect(
      footer.getByRole('link', { name: org.dpo.email }),
    ).toHaveAttribute('href', `mailto:${org.dpo.email}`);
  }
});
