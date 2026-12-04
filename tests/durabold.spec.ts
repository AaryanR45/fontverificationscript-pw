
import { test, expect } from '@playwright/test';
import { pages } from '../testdata/pages';  

const baseURL = 'https://dev-hooveras.pantheonsite.io';

// Generate a separate test for every page
for (const target of pages) {

  test(`Verify Durabold replacement - ${target.name}`, async ({ page }) => {

    // Allow up to 2 minutes per page
    test.setTimeout(120000);

    const url = `${baseURL}${target.path}`;

    const response = await page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // Verify page loads successfully
    expect(
      response?.ok(),
      `Page failed to load: ${url}`
    ).toBeTruthy();

    // Get visible page content
    const content = await page.locator('body').innerText();

    // Verify old branding is completely removed
    expect(
      content,
      `Old branding "Duragloss" still exists on ${target.name}`
    ).not.toMatch(/Duragloss/i);

  });

}
