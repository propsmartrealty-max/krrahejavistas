import { test, expect } from '@playwright/test';

test.describe('Lead Capture Conversion Pipeline', () => {
  test('PPC Campaign Page Form Submission', async ({ page }) => {
    let capturedPayload: Record<string, unknown> | null = null;

    await page.route('https://formsubmit.co/ajax/**', async (route) => {
      capturedPayload = route.request().postDataJSON();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: 'true', message: 'The form was submitted successfully.' }),
      });
    });

    // 1. Navigate to the isolated PPC landing page
    await page.goto('/campaign/google-search-baner');

    // 2. Verify the global header is hidden (CSS isolation is working)
    const header = page.locator('header');
    await expect(header).toBeHidden();

    // 3. Verify the Hero copy is present and the React form island has hydrated
    await expect(page.locator('h1')).toContainText('VISTAS');
    await expect(page.locator('text=Special Preview: google search baner')).toBeVisible();
    await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();

    // 4. Fill out the inline contact form
    await page.fill('input[name="name"]', 'Automated Test User');
    await page.fill('input[name="email"]', 'test@krahejacorpvistas.com');
    await page.fill('input[name="phone"]', '9999999999');
    await page.selectOption('select[name="configuration"]', '3BHK');

    // 5. Submit the form
    await page.click('button[type="submit"]');

    // 6. Verify FormSubmit payload and rendered success state
    await expect(page.locator('text=Brochure & Pricing Reserved')).toBeVisible({ timeout: 5000 });
    await expect(
      page.locator('text=Thank you for registering. Our luxury property advisor will connect with you shortly.')
    ).toBeVisible();
    expect(capturedPayload).toMatchObject({
      name: 'Automated Test User',
      email: 'test@krahejacorpvistas.com',
      phone: '9999999999',
      configuration: '3BHK',
    });
  });
});
