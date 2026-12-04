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
  // The clock must count down: after ~2 s it shows 4:58 or less.
  await expect(async () => {
    const [minutes = 0, seconds = 0] = (await clock.innerText()).split(':').map(Number);
    expect(minutes * 60 + seconds).toBeLessThanOrEqual(298);
  }).toPass({ timeout: 5000 });

  expect(errors).toEqual([]);
});
