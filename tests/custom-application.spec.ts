import { expect, test } from '@playwright/test';

const newSlug = 'creation-application-sur-mesure-mali';
const existingSlug = 'developpement-application-mali';

for (const locale of ['fr', 'en']) {
  test(`${locale}: home separates new development from existing app recovery`, async ({ page, request }) => {
    const path = `/${locale}/services/${newSlug}`;
    const recovery = `/${locale}/services/${existingSlug}`;
    const heading = locale === 'fr' ? 'Développement d’applications web sur mesure au Mali' : 'Custom web application development in Mali';
    await page.goto(`/${locale}`);
    const homeServices = page.locator('#services');
    await expect(homeServices.locator(`a[href="${recovery}"]`)).toHaveCount(1);
    await homeServices.locator(`a[href="${path}"]`).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://shamsi-dev.vercel.app${path}`);
    const alternate = locale === 'fr' ? 'en' : 'fr';
    await expect(page.locator(`link[hreflang="${alternate}"]`)).toHaveAttribute('href', `https://shamsi-dev.vercel.app/${alternate}/services/${newSlug}`);
    for (const slug of ['kalansup', 'digital-queue']) {
      const project = `/${locale}/projects/${slug}`;
      await expect(page.locator(`main a[href="${project}"]`)).toBeVisible();
      expect((await request.get(project)).status()).toBe(200);
    }
    expect((await request.get(recovery)).status()).toBe(200);
    await expect(page.locator(`main a[href="${recovery}"]`)).toHaveCount(1);
    const cta = locale === 'fr' ? 'Décrire mon projet d’application' : 'Describe my application project';
    await page.getByRole('link', { name: cta, exact: true }).first().click();
    await expect(page.locator('#contact-service')).toHaveValue(newSlug);
    // Confirm selection only; never submit a lead in this test.
  });
}
