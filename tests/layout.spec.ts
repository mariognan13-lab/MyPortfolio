import { expect, test } from '@playwright/test';

test('ASCII fire shows yellow sparks over blue or red-orange flames and respects reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const fire = page.locator('.ascii-fire');
  await expect(fire).toHaveAttribute('aria-hidden', 'true');
  await expect(fire).toHaveCSS('pointer-events', 'none');

  // Inspect the canvas independently of the moving illustrations above it.
  const colors = (theme: 'dark' | 'light') => fire.evaluate((canvas: HTMLCanvasElement, theme) => {
    const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
    let blue = 0;
    let red = 0;
    let orange = 0;
    let yellow = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 40) continue;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      if (b > r + 100) blue++;
      if (r > g + 100 && g < 80 && b < 80) red++;
      if (r > 220 && g >= 80 && g < 170 && b < 60) orange++;
      if (r > 220 && g >= 170 && b < 130) yellow++;
    }
    return yellow > 0 && (theme === 'dark'
      ? blue > 100 && red === 0
      : red > 100 && orange > 0 && blue === 0);
  }, theme);
  await expect.poll(() => colors('dark')).toBe(true);

  const frame = () => fire.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
  const still = async () => {
    const first = await frame();
    await page.evaluate(() => new Promise<void>(resolve => {
      let frames = 6;
      const tick = () => --frames ? requestAnimationFrame(tick) : resolve();
      requestAnimationFrame(tick);
    }));
    expect(await frame() === first).toBe(true);
    return first;
  };
  await still();
  const toggle = page.getByRole('switch', { name: 'Dark mode', exact: true });
  await toggle.click();
  await expect.poll(() => colors('light')).toBe(true);
  const reduced = await still();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(async () => await frame() !== reduced).toBe(true);
  await toggle.click();
  await expect.poll(() => colors('dark')).toBe(true);
  await page.locator('#projects').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await expect(page.locator('#hero')).not.toBeInViewport();
  await expect(page.getByRole('button', { name: /(?:Pause|Play) motion/ })).toHaveCount(0);
  await expect(page.getByRole('switch', { name: 'Background motion' })).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await still();
  await page.setViewportSize({ width: 1280, height: 720 });
  await expect(fire).toHaveJSProperty('width', 1280);
  await expect.poll(() => colors('dark')).toBe(true);
});

for (const [width, height] of [[390, 844], [1440, 900]]) {
  for (const theme of ['dark', 'light']) {
    test(`ASCII fire stays visible and animates across sections at ${width}px in ${theme} mode`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto('./#about');
      if (theme === 'light') await page.getByRole('switch', { name: 'Dark mode', exact: true }).click();
      const fire = page.locator('.ascii-fire');
      await expect(fire).toHaveCount(1);
      await expect(fire).toHaveCSS('position', 'fixed');
      const initial = await fire.boundingBox();
      // Sample the rendered margin so an opaque section covering a moving canvas fails too.
      const edge = () => page.screenshot({ clip: { x: 0, y: height - 160, width: 14, height: 152 } });
      for (const id of ['about', 'projects', 'skills', 'timeline', 'research', 'contact', 'hero']) {
        const section = page.locator('#' + id);
        await section.evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
        await expect(section).toBeInViewport();
        await expect(fire).toBeInViewport({ ratio: 1 });
        expect(await fire.boundingBox()).toEqual(initial);
        const before = await edge();
        await expect.poll(async () => !(await edge()).equals(before), {
          message: 'Expected visible fire movement at #' + id,
        }).toBe(true);
      }
    });
  }
}

test('background motion runs by default and follows the reduced-motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  const satellite = page.locator('.satellite');
  await expect(satellite).toHaveCSS('animation-name', 'float');
  await expect(satellite).toHaveCSS('animation-play-state', 'running');
  await expect(page.getByRole('button', { name: /(?:Pause|Play) motion/ })).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(satellite).toHaveCSS('animation-name', 'none');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await expect(page.locator('h1')).toBeInViewport();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(satellite).toHaveCSS('animation-name', 'float');
  await expect(satellite).toHaveCSS('animation-play-state', 'running');
});

test('mobile menu supports Escape, section navigation and returning home', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('./');
  const toggle = page.locator('#menu-toggle');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await toggle.click();
  await expect(nav.getByRole('link', { name: 'About' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(nav).toBeHidden();
  await toggle.click();
  await nav.getByRole('link', { name: 'Projects' }).click();
  await expect(page.locator('#projects-title')).toBeInViewport();
  await expect(nav).toBeHidden();
  await page.getByRole('link', { name: 'Mario Seelam home' }).click();
  await expect(page.locator('h1')).toBeInViewport();
  await page.getByRole('link', { name: 'Get in touch' }).click();
  await expect(page.locator('#contact-heading')).toBeInViewport();
  await page.getByRole('link', { name: 'Back to top' }).click();
  await expect(page.locator('h1')).toBeInViewport();
});

test('certification filters respect links from search, the skills map and bookmarks', async ({ page }) => {
  await page.goto('./#research');
  const python = page.getByRole('group', { name: 'Filter certifications by topic' })
    .getByRole('button', { name: 'Python' });
  const aws = page.locator('#aws-architecture');
  await python.click();
  await expect(python).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.credentials details:visible')).toHaveCount(2);
  await expect(aws).toBeHidden();
  await page.keyboard.press('Control+k');
  await page.getByRole('searchbox').fill('Cloud Architecting');
  await page.keyboard.press('Enter');
  await expect(aws).toBeFocused();
  await expect(aws).toBeInViewport();
  await expect(aws.getByRole('link')).toBeVisible();
  await python.click();
  await page.locator('.map').getByRole('button', { name: 'Cloud & Linux' }).click();
  await page.locator('.evidence').getByRole('link', { name: 'Cloud Architecting' }).click();
  await expect(aws.getByRole('link')).toBeVisible();
  await expect(aws).toBeInViewport();
  await page.goto('./#python-1');
  await page.reload();
  await expect(page.locator('#python-1')).toHaveJSProperty('open', true);
  await expect(page.locator('#python-1')).toBeInViewport();
});

test('header and About buttons download the same resume PDF', async ({ page }) => {
  await page.goto('./#about');
  for (const link of [
    page.getByRole('banner').getByRole('link', { name: 'Resume' }),
    page.getByRole('link', { name: 'Download resume' }),
  ]) {
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    expect(download.suggestedFilename()).toBe('Mario-Seelam-Resume.pdf');
    expect(await download.failure()).toBeNull();
    expect(download.url()).toBe(new URL('./resume.pdf', page.url()).href);
  }
  const file = await page.request.get('./resume.pdf');
  expect(file.headers()['content-type']).toContain('application/pdf');
  expect((await file.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('portfolio fits narrow phones, tablets and desktops without horizontal scrolling', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1024, 720], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('link', { name: 'View projects' })).toBeInViewport({ ratio: 1 });
  }
});
