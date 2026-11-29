import { test, expect } from '@playwright/test';

test('opens the clinic queue checklist from the national guide and finds the contact path', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 815 });
  await page.goto('/fr/guides/choisir-consultant-informatique-mali');
  const link = page.getByRole('link', { name: 'Accueil en clinique : les tests à faire avant d’acheter' });
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/fr\/guides\/file-attente-clinique-mali$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/File d’attente en clinique au Mali/);
  await expect(page.getByText(/31 contrôles sur des données fictives/)).toBeVisible();
  await expect(page.getByText(/ni un test d’accès public/)).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://shamsi-dev.vercel.app/fr/guides/file-attente-clinique-mali');
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://shamsi-dev.vercel.app/en/guides/file-attente-clinique-mali');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  await page.getByRole('link', { name: 'Discuter d’un pilote Kabala' }).click();
  await expect(page).toHaveURL(/\/fr#contact$/);
  await expect(page.locator('#contact')).toBeVisible();
});

test('serves English content and lists both versions in the sitemap', async ({ page, request }) => {
  await page.goto('/en/guides/file-attente-clinique-mali');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Choosing a clinic queue system in Mali/);
  await expect(page.getByRole('heading', { name: 'Check the public display and permissions.' })).toBeVisible();
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  expect(xml).toContain('https://shamsi-dev.vercel.app/fr/guides/file-attente-clinique-mali');
  expect(xml).toContain('https://shamsi-dev.vercel.app/en/guides/file-attente-clinique-mali');
});
