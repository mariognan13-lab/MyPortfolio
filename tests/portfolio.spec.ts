import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('appearance preferences persist and work with system mode', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Appearance' }).click();
  await page.getByRole('radio', { name: 'violet' }).check();
  await page.getByRole('radio', { name: /light/i }).check();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'violet');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'violet');
  await page.getByRole('button', { name: 'Appearance' }).click();
  await page.getByRole('radio', { name: /system/i }).check();
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(248, 250, 252)');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(9, 13, 19)');
});

test('project dialogs stay navigable and restore focus', async ({ page }) => {
  await page.setViewportSize({ width: 380, height: 650 });
  await page.goto('/#projects');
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
  await page.goto('/');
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
  await page.goto('/#projects');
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

test('home and expanded skills map pass accessibility checks', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Mario Seelam.' })).toBeVisible();
  const home = await new AxeBuilder({ page }).analyze();
  expect(home.violations).toEqual([]);

  await page.getByLabel('Expand map').click();
  const expanded = await new AxeBuilder({ page }).analyze();
  expect(expanded.violations).toEqual([]);
});
