import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('light and dark themes persist with fixed accents independently of the device theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('./');
  const toggle = page.getByRole('switch', { name: 'Dark mode', exact: true });
  const action = page.getByRole('link', { name: 'View projects' });
  await expect(toggle).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(action).toHaveCSS('background-color', 'rgb(38, 100, 222)');
  await expect(page.getByRole('radio')).toHaveCount(0);
  await expect(page.getByRole('switch', { name: 'Background motion' })).toHaveCount(0);

  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(248, 250, 252)');
  await expect(action).toHaveCSS('background-color', 'rgb(194, 52, 39)');
  await expect(page.locator('#skills-map .evidence a').first()).toHaveCSS('color', 'rgb(191, 48, 38)');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).not.toBeChecked();
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(248, 250, 252)');
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(toggle).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(action).toHaveCSS('background-color', 'rgb(38, 100, 222)');
  await expect(page.locator('#skills-map .evidence a').first()).toHaveCSS('color', 'rgb(120, 171, 255)');
  await page.reload();
  await expect(toggle).toBeChecked();
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(9, 13, 19)');
});

test('legacy system and accent preferences fall back to the fixed theme palettes', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('theme', 'system');
    localStorage.setItem('accent', 'violet');
  });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('./');
  const toggle = page.getByRole('switch', { name: 'Dark mode', exact: true });
  await expect(toggle).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('link', { name: 'View projects' }))
    .toHaveCSS('background-color', 'rgb(38, 100, 222)');
  await toggle.click();
  await expect(page.getByRole('link', { name: 'View projects' }))
    .toHaveCSS('background-color', 'rgb(194, 52, 39)');
});

test('the theme toggle works when local storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    for (const method of ['getItem', 'setItem']) {
      Object.defineProperty(Storage.prototype, method, {
        value() { throw new DOMException('Storage is blocked', 'SecurityError'); },
      });
    }
  });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('./');
  const toggle = page.getByRole('switch', { name: 'Dark mode', exact: true });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(errors).toEqual([]);
});

test('project dialogs stay navigable and restore focus', async ({ page }) => {
  await page.setViewportSize({ width: 380, height: 650 });
  await page.goto('./#projects');
  const trigger = page.getByRole('button', { name: 'View details for Traffic IQ' });
  await trigger.click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Traffic IQ' })).toBeVisible();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Rice Yield Predictor' })).toBeVisible();
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Close dialog' })).toBeInViewport();
  await expect(page.getByRole('dialog').locator('.project-content')).toHaveCSS('overflow-y', 'auto');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('skills map supports search, connections and keyboard navigation', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Search portfolio' }).click();
  await page.getByRole('searchbox').fill('Python');
  await expect(page.getByRole('link', { name: 'Python Skills map' })).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('link', { name: 'Python Skills map' })).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(page.getByRole('searchbox')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#skills-map')).toBeInViewport();
  await expect(page.locator('[data-topic="python"]')).toHaveAttribute('aria-pressed', 'true');
  await page.getByLabel('Expand map').click();
  const dialog = page.getByRole('dialog', { name: 'Skills map' });
  await dialog.getByRole('button', { name: 'Cloud & Linux' }).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(dialog.locator('.topic-title')).toContainText('Git & GitHub');
  await page.keyboard.press('Escape');
  await expect(page.getByLabel('Expand map')).toBeFocused();
});

test('technology links, zoom and related credentials work together', async ({ page }) => {
  await page.goto('./#projects');
  await page.getByRole('link', { name: 'Mapbox on the skills map' }).click();
  await expect(page.locator('.topic-title')).toHaveText('Computer Networks');
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect(page.getByLabel('Zoom level')).toHaveText('125%');
  await page.locator('.related').getByRole('button', { name: 'Cloud & Linux' }).click();
  await page.getByLabel('Expand map').click();
  await page.getByRole('dialog').getByRole('link', { name: 'Cloud Architecting' }).click();
  await expect(page.locator('#aws-architecture')).toHaveJSProperty('open', true);
  await expect(page.locator('#aws-architecture')).toBeFocused();
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('searchbox')).toBeFocused();
});

for (const theme of ['dark', 'light']) {
  test(`home and expanded skills map pass accessibility checks in ${theme} mode`, async ({ page }) => {
    await page.goto('./');
    if (theme === 'light') await page.getByRole('switch', { name: 'Dark mode', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Mario Seelam.' })).toBeVisible();
    const home = await new AxeBuilder({ page }).analyze();
    expect(home.violations).toEqual([]);

    await page.getByLabel('Expand map').click();
    const expanded = await new AxeBuilder({ page }).analyze();
    expect(expanded.violations).toEqual([]);
  });
}
