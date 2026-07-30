import { test, expect } from '@playwright/test';

test('Verify Home Page Loads Successfully', async ({ page }) => {

  await page.goto('https://katalon-demo-cura.herokuapp.com/');

  await expect(page).toHaveTitle('CURA Healthcare Service');
  
    // console.log(await page.locator('h1').textContent());
  // await expect(page.getByRole('heading', { name: 'CURA Healthcare Service' })).toBeVisible();
  await expect(page.locator('h1')).toHaveText('CURA Healthcare Service');

  await expect(page.getByRole('link', { name: 'Make Appointment' })
).toBeVisible();

});