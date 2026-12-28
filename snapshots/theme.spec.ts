import { expect, test, type Page } from '@playwright/test';

const html = (page: Page) => page.locator('html');
const toggle = (page: Page) =>
  page.getByRole('button', { name: 'Toggle theme' });
const menu = (page: Page) => page.getByRole('group', { name: 'Theme' });
const storedTheme = (page: Page) =>
  page.evaluate(() => localStorage.getItem('theme'));

async function choose(page: Page, label: string) {
  await toggle(page).click();
  await menu(page).getByRole('button', { name: label }).click();
}

test('follows the system setting until a choice is made', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(html(page)).toContainClass('dark');
  expect(await storedTheme(page)).toBeNull();

  // A change of the system setting applies without a reload.
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(html(page)).not.toContainClass('dark');
});

test('a choice is stored and survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/about');
  await choose(page, 'Dark');
  await expect(html(page)).toContainClass('dark');
  expect(await storedTheme(page)).toBe('dark');

  await page.reload();
  await expect(html(page)).toContainClass('dark');

  await choose(page, 'Light');
  await expect(html(page)).not.toContainClass('dark');
  expect(await storedTheme(page)).toBe('light');
});

test('"System" goes back to following the system', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await choose(page, 'Light');
  await expect(html(page)).not.toContainClass('dark');

  await choose(page, 'System');
  await expect(html(page)).toContainClass('dark');
  expect(await storedTheme(page)).toBe('system');
});

test('a stored dark theme is applied before the app scripts load', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
  // Only the inline script in <head> can run.
  await page.route('**/_next/static/**/*.js', (route) => route.abort());
  await page.goto('/');
  await expect(html(page)).toContainClass('dark');
});

test('the menu closes after a choice and on Escape', async ({ page }) => {
  await page.goto('/contact');
  await expect(menu(page)).toBeHidden();

  await toggle(page).click();
  await expect(menu(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu(page)).toBeHidden();

  await choose(page, 'Dark');
  await expect(menu(page)).toBeHidden();
});

test('the menu works from the keyboard', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await toggle(page).focus();
  await page.keyboard.press('Enter');
  await expect(menu(page)).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(menu(page).getByRole('button', { name: 'Light' })).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(html(page)).toContainClass('dark');
  await expect(menu(page)).toBeHidden();
  await expect(toggle(page)).toBeFocused();
});

test('a choice made in another tab applies here too', async ({
  context,
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const other = await context.newPage();
  await other.emulateMedia({ colorScheme: 'light' });
  await other.goto('/about');

  await choose(other, 'Dark');
  await expect(html(page)).toContainClass('dark');
});
