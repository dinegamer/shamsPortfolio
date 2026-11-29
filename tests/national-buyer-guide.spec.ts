import { expect, test } from '@playwright/test';

test('the national buyer guide is useful without JavaScript and links to evidence', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  await page.goto('http://localhost:3000/fr/guides/choisir-consultant-informatique-mali');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('agence de développement d’applications au Mali');
  for (const heading of ['Consultant indépendant', 'Agence de développement', 'Éditeur de logiciel métier']) {
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  }
  await expect(page.getByText(/il ne classe pas les prestataires/)).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/fr\/guides\/choisir-consultant-informatique-mali$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.getByRole('link', { name: 'Voir les contrôles KalanSUP sur données fictives' }).click();
  await expect(page.getByRole('heading', { name: 'Trois usages KalanSUP vérifiés' })).toBeVisible();
  await context.close();
});

test('English guide leads to the English takeover proof', async ({ page }) => {
  await page.goto('/en/guides/choisir-consultant-informatique-mali');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('app development agency in Mali');
  await page.getByRole('link', { name: 'Try a fix on our own website' }).click();
  await expect(page.getByRole('heading', { name: 'See the fix for yourself' })).toBeVisible();
});
