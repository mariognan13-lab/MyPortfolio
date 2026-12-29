import { expect, test } from '@playwright/test';

test('certification search preserves the selected skills topic across categories', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('./#skills-map');
  const map = page.locator('#skills-map');
  await map.getByRole('button', { name: 'Java', exact: true }).click();

  for (const [title, id] of [
    ['Cloud Architecting', 'aws-architecture'],
    ['Python Essentials 1', 'python-1'],
    ['Responsive Web Design', 'responsive'],
    ['Machine Learning Foundation', 'machine-learning'],
  ]) {
    await test.step(title, async () => {
      await page.getByRole('button', { name: 'Search portfolio' }).click();
      const dialog = page.getByRole('dialog', { name: 'Search portfolio' });
      await dialog.getByRole('searchbox').fill(title);
      const result = dialog.getByRole('link').first();
      await expect(result).toContainText(title);
      await expect(result).toHaveAttribute('href', '#' + id);
      await page.keyboard.press('Enter');

      await expect(dialog).toHaveCount(0);
      await expect(page.locator('#' + id)).toHaveJSProperty('open', true);
      await expect(page.locator('#' + id)).toBeFocused();
      await expect(page.locator('#' + id)).toBeInViewport();
      await expect(map.locator('.topic-title')).toHaveText('Java');
      await expect(map.getByRole('button', { name: 'Java', exact: true }))
        .toHaveAttribute('aria-pressed', 'true');
      expect(errors).toEqual([]);
    });
  }
});

test('search recovers from no results and restores keyboard focus when dismissed', async ({ page }) => {
  await page.goto('./');
  const trigger = page.getByRole('button', { name: 'Search portfolio' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Search portfolio' });
  const input = dialog.getByRole('searchbox');
  await expect(input).toBeFocused();
  await input.fill('no-such-portfolio-entry');
  await expect(dialog.getByRole('status')).toHaveText('No matches. Try a project name or technology.');
  await expect(dialog.getByRole('link')).toHaveCount(0);
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(input).toBeFocused();
  await expect(dialog).toBeVisible();

  await input.fill('Mapbox');
  await expect(dialog.getByRole('status')).toHaveCount(0);
  await expect(dialog.getByRole('link')).toHaveCount(2);
  const project = dialog.getByRole('link', { name: 'Traffic IQ Projects', exact: true });
  const topic = dialog.getByRole('link', { name: 'Computer Networks Skills map', exact: true });
  await page.keyboard.press('ArrowDown');
  await expect(project).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(topic).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(project).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(input).toBeFocused();
  // Chromium clears a populated search input before dismissing its dialog.
  await page.keyboard.press('Escape');
  await expect(input).toHaveValue('');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await page.keyboard.press('Meta+k');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('');
  await dialog.getByRole('button', { name: 'Close dialog' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('project navigation wraps in both directions and supports keyboard navigation', async ({ page }) => {
  await page.goto('./#projects');
  const trigger = page.getByRole('button', { name: 'View details for Traffic IQ' });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  const close = dialog.getByRole('button', { name: 'Close dialog' });
  const next = dialog.getByRole('button', { name: 'Next', exact: true });
  await expect(close).toBeFocused();
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog')).toHaveCount(1);
  await expect(dialog.getByRole('searchbox')).toHaveCount(0);
  for (const target of [
    dialog.getByRole('region', { name: 'Traffic IQ details', exact: true }),
    dialog.getByRole('link', { name: 'GitHub repository for Traffic IQ' }),
    dialog.getByRole('button', { name: 'Previous', exact: true }),
    next,
  ]) {
    await page.keyboard.press('Tab');
    await expect(target).toBeFocused();
  }
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('button', { name: 'Previous', exact: true })).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(dialog.getByRole('heading', { name: 'CrimeAlert Pulse', exact: true })).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'GitHub repository for CrimeAlert Pulse' }))
    .toHaveAttribute('href', 'https://github.com/mariognan13-lab/Capstone-project');

  for (const title of ['Traffic IQ', 'Rice Yield Predictor', 'CrimeAlert Pulse', 'Traffic IQ']) {
    await next.click();
    await expect(dialog.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(dialog.getByRole('region', { name: title + ' details', exact: true })).toBeVisible();
    await expect(next).toBeFocused();
  }
  await close.click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('skills map enforces zoom limits and shares topic selection with the expanded map', async ({ page }) => {
  await page.goto('./#skills-map');
  const map = page.locator('#skills-map');
  const zoomIn = map.getByRole('button', { name: 'Zoom in', exact: true });
  const zoomOut = map.getByRole('button', { name: 'Zoom out', exact: true });
  await expect(map.getByLabel('Zoom level')).toHaveText('100%');
  await expect(zoomOut).toBeDisabled();
  await map.getByRole('button', { name: 'Python', exact: true }).click();
  for (const zoom of [125, 150, 175, 200, 225, 250]) {
    await zoomIn.click();
    await expect(map.getByLabel('Zoom level')).toHaveText(zoom + '%');
  }
  await expect(zoomIn).toBeDisabled();
  await zoomOut.click();
  await expect(map.getByLabel('Zoom level')).toHaveText('225%');
  await expect(zoomIn).toBeEnabled();

  const expand = map.getByRole('button', { name: 'Expand map', exact: true });
  await expand.click();
  const dialog = page.getByRole('dialog', { name: 'Skills map', exact: true });
  await expect(dialog.locator('.topic-title')).toHaveText('Python');
  await expect(dialog.getByLabel('Zoom level')).toHaveText('100%');
  await dialog.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect(dialog.getByLabel('Zoom level')).toHaveText('125%');
  await dialog.getByRole('button', { name: 'Reset map', exact: true }).click();
  await expect(dialog.getByLabel('Zoom level')).toHaveText('100%');
  await expect(dialog.getByRole('button', { name: 'Zoom out', exact: true })).toBeDisabled();
  await expect(dialog.locator('.topic-title')).toHaveText('Computer Science');
  await page.keyboard.press('Escape');

  await expect(expand).toBeFocused();
  await expect(map.locator('.topic-title')).toHaveText('Computer Science');
  await expect(map.getByLabel('Zoom level')).toHaveText('225%');
  await map.getByRole('button', { name: 'Reset map', exact: true }).click();
  await expect(map.getByLabel('Zoom level')).toHaveText('100%');
  await expect(zoomOut).toBeDisabled();
  await expect(zoomIn).toBeEnabled();
});
