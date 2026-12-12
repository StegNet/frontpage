import { expect, test, type Page } from '@playwright/test';
import { org } from '../src/lib/org';

const stored = async (page: Page) => {
  const raw = await page.evaluate(() =>
    localStorage.getItem('privacy-choices'),
  );
  return raw === null ? null : JSON.parse(raw);
};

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

  test('"Reject all" is remembered and keeps everything off', async ({
    page,
  }) => {
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Reject all' }).click();
    await expect(banner(page)).toBeHidden();
    expect(await stored(page)).toEqual({
      v: 2,
      monitoring: false,
      replay: false,
    });
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(banner(page)).toBeHidden();
  });

  test('"Allow all" stores consent to both', async ({ page }) => {
    await page.goto('/about');
    await banner(page).getByRole('button', { name: 'Allow all' }).click();
    await expect(banner(page)).toBeHidden();
    expect(await stored(page)).toEqual({
      v: 2,
      monitoring: true,
      replay: true,
    });
  });

  test('optional items start unticked', async ({ page }) => {
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'More choices' }).click();
    await expect(
      banner(page).getByRole('checkbox', {
        name: 'Error and performance monitoring',
      }),
    ).not.toBeChecked();
    await expect(
      banner(page).getByRole('checkbox', { name: 'Session replay' }),
    ).not.toBeChecked();
  });

  test('a choice made under older terms is asked again', async ({ page }) => {
    await page.addInitScript(() =>
      localStorage.setItem(
        'privacy-choices',
        JSON.stringify({ monitoring: true, replay: false }),
      ),
    );
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
  });

  test('consent can be withdrawn from the footer', async ({ page }) => {
    await page.goto('/contact');
    await banner(page).getByRole('button', { name: 'Allow all' }).click();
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
    expect(await stored(page)).toEqual({
      v: 2,
      monitoring: false,
      replay: false,
    });
  });

  test('a no that cannot be saved does not keep an earlier yes', async ({
    page,
  }) => {
    await page.goto('/contact');
    await banner(page).getByRole('button', { name: 'Allow all' }).click();
    // The browser still reads storage but refuses writes (e.g. it's full).
    await page.evaluate(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException('Storage is full', 'QuotaExceededError');
      };
    });
    await page.getByRole('button', { name: 'Privacy settings' }).click();
    await banner(page)
      .getByRole('checkbox', { name: 'Error and performance monitoring' })
      .uncheck();
    await banner(page).getByRole('button', { name: 'Save choices' }).click();
    await expect(banner(page)).toBeHidden();
    // The old yes is gone, so a reload asks again instead of starting Sentry.
    expect(await stored(page)).toBeNull();
    await page.reload();
    await expect(banner(page)).toBeVisible();
  });

  test('closing privacy settings discards unsaved changes', async ({
    page,
  }) => {
    await page.goto('/');
    await banner(page).getByRole('button', { name: 'Reject all' }).click();
    const saved = await stored(page);
    const settings = page.getByRole('button', { name: 'Privacy settings' });
    const monitoring = banner(page).getByRole('checkbox', {
      name: 'Error and performance monitoring',
    });
    await settings.click();
    await monitoring.check();
    await banner(page)
      .getByRole('button', { name: 'Close privacy choices' })
      .click();

    await expect(banner(page)).toBeHidden();
    expect(await stored(page)).toEqual(saved);
    await settings.click();
    await expect(monitoring).not.toBeChecked();
    await expect(
      banner(page).getByRole('checkbox', { name: 'Session replay' }),
    ).toBeDisabled();
  });

  test('withdrawal clears the replay session in another open tab', async ({
    context,
    page,
  }) => {
    // Keep this test local even when the export has a Sentry DSN configured.
    await context.route('https://**/*', (route) => route.abort());
    await page.goto('/contact');
    await banner(page).getByRole('button', { name: 'Allow all' }).click();

    const other = await context.newPage();
    await other.goto('/contact');
    const otherSettings = other.getByRole('button', {
      name: 'Privacy settings',
    });
    const otherMonitoring = banner(other).getByRole('checkbox', {
      name: 'Error and performance monitoring',
    });
    await otherSettings.click();
    await expect(otherMonitoring).toBeChecked();
    await banner(other)
      .getByRole('button', { name: 'Close privacy choices' })
      .click();

    // Seed a session marker so the test does not need a live replay transport.
    const replayKey = 'sentryReplaySession';
    await other.evaluate(
      (key) => sessionStorage.setItem(key, 'active'),
      replayKey,
    );

    await page.getByRole('button', { name: 'Privacy settings' }).click();
    await banner(page)
      .getByRole('checkbox', { name: 'Error and performance monitoring' })
      .uncheck();
    await banner(page).getByRole('button', { name: 'Save choices' }).click();

    await expect
      .poll(() =>
        other.evaluate((key) => sessionStorage.getItem(key), replayKey),
      )
      .toBeNull();
    await otherSettings.click();
    await expect(otherMonitoring).not.toBeChecked();
    await expect(
      banner(other).getByRole('checkbox', { name: 'Session replay' }),
    ).toBeDisabled();
  });
});

for (const path of ['/privacy', '/privacy/hr']) {
  test(`${path} declares its own canonical URL and both language alternatives`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${org.url}${path}`,
    );
    for (const [language, alternate] of Object.entries({
      en: '/privacy',
      hr: '/privacy/hr',
    })) {
      await expect(
        page.locator(`head link[rel="alternate"][hreflang="${language}"]`),
      ).toHaveAttribute('href', `${org.url}${alternate}`);
    }
  });
}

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
  // Who we are: the general contact and the DPO's own address.
  const who = main.getByRole('region', { name: '1. Who we are' });
  await expect(
    who.getByRole('link', { name: org.policyEmail, exact: true }),
  ).toHaveAttribute('href', `mailto:${org.policyEmail}`);
  await expect(
    who.getByRole('link', { name: org.dpo.policyEmail }),
  ).toHaveAttribute('href', `mailto:${org.dpo.policyEmail}`);
  // Your rights: the shared data protection address.
  const rights = main.getByRole('region', { name: '8. Your rights' });
  await expect(
    rights.getByRole('link', { name: org.dpo.email }),
  ).toHaveAttribute('href', `mailto:${org.dpo.email}`);
  await expect(
    main.getByRole('link', { name: 'Hrvatska verzija' }),
  ).toHaveAttribute('href', '/privacy/hr');
});

test.describe('contents links', () => {
  // Jump at once instead of scrolling smoothly, so the end position is known.
  test.use({ reducedMotion: 'reduce' });

  test('keep the heading clear of the fixed nav', async ({ page }) => {
    await page.goto('/privacy');
    const link = page
      .getByRole('navigation', { name: 'Contents' })
      .getByRole('link')
      .nth(6);
    const id = (await link.getAttribute('href'))!.slice(1);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    const navBottom = await page
      .getByRole('navigation', { name: 'Main' })
      .evaluate((nav) => nav.getBoundingClientRect().bottom);
    const headingTop = await page
      .locator(`[id="${id}"]`)
      .evaluate((heading) => heading.getBoundingClientRect().top);
    // Near the top of the window, but below the nav, not under it.
    expect(headingTop).toBeGreaterThanOrEqual(navBottom);
    expect(headingTop).toBeLessThan(200);
  });
});

test('Croatian privacy policy matches the English one', async ({ page }) => {
  await page.goto('/privacy/hr');
  const article = page.getByRole('main').locator('article');
  await expect(article).toHaveAttribute('lang', 'hr');
  await expect(
    article.getByRole('heading', { level: 1, name: 'Politika privatnosti' }),
  ).toBeVisible();
  await expect(article).toContainText(
    'Verzija 1.0 · Na snazi od 4. prosinca 2026.',
  );
  const sections = (lang: string) =>
    page
      .goto(lang === 'hr' ? '/privacy/hr' : '/privacy')
      .then(() => page.getByRole('main').locator('article > section').count());
  expect(await sections('hr')).toBe(await sections('en'));
  await page.goto('/privacy/hr');
  await expect(
    page.getByRole('link', { name: org.dpo.email }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'English version' }),
  ).toHaveAttribute('href', '/privacy');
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
