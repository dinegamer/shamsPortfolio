import { expect, test } from '@playwright/test';

const storageKey = 'shamsi-lead-origin-v1';
test.beforeEach(async ({ page }) => {
  await page.route('https://formsubmit.co/**', route => route.abort());
});

for (const source of ['linkedin', 'pinterest']) {
  test(`allowlisted ${source} campaign overrides earlier GBP and reaches the enquiry`, async ({ page }) => {
    let payload: Record<string, string> = {};
    await page.route('https://formsubmit.co/ajax/**', async route => {
      payload = route.request().postDataJSON();
      await route.fulfill({ json: { success: true } });
    });
    await page.goto('/fr/shamsi-digital?utm_source=google&utm_medium=organic&utm_campaign=gbp');
    await expect.poll(() => page.evaluate(key => JSON.parse(sessionStorage.getItem(key) ?? 'null')?.source, storageKey)).toBe('google');
    await page.goto(`/fr/projects/digital-queue?utm_source=${source}&utm_medium=organic_social&utm_campaign=accueil_pilote`);
    await expect.poll(() => page.evaluate(key => JSON.parse(sessionStorage.getItem(key) ?? 'null')?.source, storageKey)).toBe(source);
    await page.locator('main header').getByRole('link', { name: 'Voir la démo pour mon accueil' }).click();
    await expect(page.locator('#contact-service')).toHaveValue('file-attente-virtuelle');
    await page.locator('#contact-name').fill('Prospect fictif');
    await page.locator('#contact-email').fill('test@example.com');
    await page.locator('#contact-message').fill('Guichet fictif, aucun véritable destinataire.');
    await page.waitForTimeout(2600);
    await page.getByRole('button', { name: 'Demander la démo' }).click();
    await expect(page.getByRole('status')).toBeVisible();
    expect(payload).toMatchObject({ source, medium: 'organic_social', campaign: 'accueil_pilote' });
  });
}

test('a known social source with a different medium is not retained', async ({ page }) => {
  await page.goto('/fr/shamsi-digital?utm_source=linkedin&utm_medium=email&utm_campaign=accueil_pilote');
  await expect(page.locator('#contact-service')).toBeVisible();
  expect(await page.evaluate(key => sessionStorage.getItem(key), storageKey)).toBeNull();
});
