import { expect, test } from '@playwright/test';

test('KalanSUP : preuves visibles, ouvrables au clavier et sans compte sur mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/fr/services/kalansup-universites');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Logiciel de gestion universitaire au Mali');
  const checks = page.locator('#kalansup-controles summary');
  await expect(checks).toHaveCount(3);
  await checks.first().focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText(/Le personnel autorisé peut toujours faire l’appel manuel/)).toBeVisible();
  await checks.nth(1).click();
  await expect(page.getByText(/Deux installations d’essai/)).toBeVisible();
  await checks.nth(2).click();
  await expect(page.getByText(/Ni le nom complet ni le matricule complet/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/fr\/services\/kalansup-universites$/);
});

test('Consultant vers reprise : accès public au formulaire et au correctif sans envoi', async ({ page }) => {
  await page.goto('/fr/services/consultant-informatique-bamako');
  await page.getByRole('link', { name: /Application bloquée à Bamako/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reprise d’application web à Bamako');
  await expect(page.getByRole('link', { name: 'Lire la correction sur GitHub' })).toHaveAttribute('href', /github\.com\/dinegamer\/shamsPortfolio\/commit\//);
  await page.getByRole('link', { name: 'Essayer sur le formulaire' }).click();
  await expect(page).toHaveURL(/\/fr\/shamsi-digital\?service=developpement-application-mali#contact$/);
  await expect(page.locator('form')).toBeVisible();
});

test('English pages retain localized proofs and canonical', async ({ page }) => {
  await page.goto('/en/services/kalansup-universites');
  await expect(page.getByRole('heading', { name: 'Three verified KalanSUP capabilities' })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/en\/services\/kalansup-universites$/);
});
