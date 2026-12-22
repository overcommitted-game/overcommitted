import { expect, test } from '@playwright/test';

test('game boots and a round runs', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/');
  const play = page.getByRole('button', { name: 'Jugar', exact: true });
  await expect(play).toBeEnabled();
  await play.click();

  const clock = page.getByTestId('clock');
  await expect(clock).toHaveText('5:00');
  // A round starts with two tasks, one card each.
  await expect(page.getByRole('listitem')).toHaveCount(2);
  // The steps are drawn with images, and they loaded: a broken one measures 0.
  await expect(async () => {
    const widths = await page.locator('.card-steps img').evaluateAll((imgs) => imgs.map((img) => (img as HTMLImageElement).naturalWidth));
    expect(new Set(widths)).toEqual(new Set([16]));
  }).toPass({ timeout: 5000 });
  // The clock must count down: after ~2 s it shows 4:58 or less.
  await expect(async () => {
    const [minutes = 0, seconds = 0] = (await clock.innerText()).split(':').map(Number);
    expect(minutes * 60 + seconds).toBeLessThanOrEqual(298);
  }).toPass({ timeout: 5000 });

  expect(errors).toEqual([]);
});

test('start screen shows the saved best score', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('overcommitted.best', '420');
  });
  await page.goto('/');
  await expect(page.getByText('Tu mejor puntaje: 420')).toBeVisible();
});

test('the signs in the world are text, not stretched canvas pixels', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Cafetera')).toBeVisible();
  await expect(page.getByText('Agente IA')).toHaveCount(3);
});

test('words are set in the readable font, and the title in the pixel one', async ({ page }) => {
  await page.goto('/');
  const loadedFonts = () => page.evaluate(() => [...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family.replaceAll('"', '')).sort());
  await expect.poll(loadedFonts).toEqual(['Press Start 2P', 'VT323']);
  await expect(page.getByRole('heading')).toHaveCSS('font-family', /^"Press Start 2P"/);
  await expect(page.getByRole('button')).toHaveCSS('font-family', /^VT323/);
  await expect(page.getByText('Cafetera')).toHaveCSS('font-family', /^VT323/);
});

test('round ends, shows results and replays clean', async ({ page }) => {
  test.slow(); // CI draws much slower than a dev machine
  // A fake clock, installed before the page loads: time flows normally until runFor fast-forwards it.
  await page.clock.install();
  // 20 frames per second instead of 60: a whole round at 60 timed out in CI.
  // 50 ms stays under the core's maxDtMs, so no game time is lost.
  await page.addInitScript(() => {
    window.requestAnimationFrame = (callback) => window.setTimeout(() => { callback(performance.now()); }, 50);
    window.cancelAnimationFrame = (id) => { window.clearTimeout(id); };
  });
  await page.goto('/');
  const play = page.getByRole('button', { name: 'Jugar', exact: true });
  await expect(play).toBeEnabled();
  await play.click();
  const clock = page.getByTestId('clock');
  await expect(clock).toHaveText('5:00');

  await page.clock.runFor(300_000);
  await expect(page.getByRole('heading', { name: 'Se terminó la jornada' })).toBeVisible();
  await expect(page.getByRole('img', { name: /de 3 estrellas/ })).toBeVisible();

  await page.getByRole('button', { name: 'Jugar de nuevo' }).click();
  await expect(clock).toHaveText('5:00');
});

test('the start screen grows with the monitor', async ({ page }) => {
  await page.goto('/');
  const shareOfScreen = async (width: number, height: number) => {
    await page.setViewportSize({ width, height });
    const box = await page.locator('.panel').boundingBox();
    return (box?.height ?? 0) / height;
  };
  await page.evaluate(() => document.fonts.ready);
  const onLaptop = await shareOfScreen(1280, 720);
  expect(onLaptop).toBeGreaterThan(0.4);
  expect(await shareOfScreen(2560, 1440)).toBeCloseTo(onLaptop, 1);
});
