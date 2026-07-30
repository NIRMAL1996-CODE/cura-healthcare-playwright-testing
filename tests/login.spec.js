import { test, expect } from '@playwright/test';

test('Verify User Can Login Successfully', async ({ page }) => {

  await page.goto('https://katalon-demo-cura.herokuapp.com/');

  await page.getByRole('link', { name: 'Make Appointment' }).click();

  await expect(page.locator('h2')).toHaveText('Login');

  await page.locator('#txt-username').fill('John Doe');

  await page.locator('#txt-password').fill('ThisIsNotAPassword');

  await page.locator('#btn-login').click();

  await expect(page).toHaveURL(/appointment/);

  await expect(page.getByRole('heading', { name: 'Make Appointment' })
  ).toBeVisible();

});