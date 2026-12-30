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
    ['Red Hat System Administration I', 'linux'],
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

  await input.fill('TomTom');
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

test('project cards flip independently and keep keyboard focus on the visible side', async ({ page }) => {
  await page.goto('./#projects');
  for (const [title, detail, repo, demo] of [
    ['Traffic IQ', 'Argon2id', 'fsd_project', 'https://trafficiq-web-2d39.onrender.com'],
    ['Rice Yield Predictor', '905 kg', 'Rice-yield-predictor', 'https://rice-yield-predictor-lets-go.streamlit.app/'],
    ['StartupGen AI', 'PPTX', 'StartUp-GENAI', 'https://startup-genai.mariognan13.workers.dev'],
  ]) {
    const card = page.getByRole('article', { name: title });
    const trigger = card.getByRole('button', { name: 'View details for ' + title });
    await trigger.press('Enter');
    await expect(card.getByRole('button', { name: 'Back to summary for ' + title })).toBeFocused();
    await expect(card.getByRole('paragraph').filter({ hasText: detail })).toBeVisible();
    await expect(trigger).toHaveCount(0);
    await page.keyboard.press('Tab');
    const live = card.getByRole('link', { name: 'Open ' + title + ' live' });
    await expect(live).toBeFocused();
    await expect(live).toHaveAttribute('href', demo);
    await expect(card.getByRole('link', { name: 'GitHub repository for ' + title }))
      .toHaveAttribute('href', 'https://github.com/mariognan13-lab/' + repo);
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'View details for StartupGen AI' })).toBeFocused();
  await expect(page.getByRole('button', { name: /Back to summary/ })).toHaveCount(2);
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
