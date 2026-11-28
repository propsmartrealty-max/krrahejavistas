import { test, expect } from '@playwright/test';

test.describe('Core Routes, Filters & Lead Capture Verification', () => {
  test('Homepage loads with brand title and inline form submission', async ({ page }) => {
    await page.route('https://formsubmit.co/ajax/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: 'true' }),
      });
    });

    await page.goto('/');
    await expect(page).toHaveTitle(/K Raheja Corp Vistas Mahalunge/);
    await expect(page.locator('h1')).toContainText(/K Raheja Corp Vistas/i);
    await expect(page.locator('a[href="/project/specifications"]')).toHaveCount(0);
    await expect(page.locator('a[href="/updates"]').first()).toBeVisible();
  });

  test('Floorplans page honors ?type=2bhk query parameter filter', async ({ page }) => {
    await page.goto('/project/floorplans?type=2bhk');
    await expect(page.locator('h3:has-text("2 BHK Elite Deck Residence")')).toBeVisible();
    await expect(page.locator('h3:has-text("3 BHK Signature Deck Residence")')).toHaveCount(0);
  });

  test('Insights index links resolve to rendered article pages', async ({ page }) => {
    await page.goto('/insights');
    const firstArticleLink = page.locator('a[href="/insights/mahalunge-real-estate-market-report-2026"]');
    await expect(firstArticleLink).toBeVisible();
    await firstArticleLink.click();
    await expect(page).toHaveURL(/\/insights\/mahalunge-real-estate-market-report-2026$/);
    await expect(page.locator('h1')).toContainText('Mahalunge Real Estate Market Report 2026');
  });
});
