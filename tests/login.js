import { expect } from '@playwright/test';

export const login = async(page)=> {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');

  await page.getByRole('link', { name: 'Make Appointment' }).click();

  await page.locator('#txt-username').fill('John Doe');

  await page.locator('#txt-password').fill('ThisIsNotAPassword');

  await page.locator('#btn-login').click();

  await expect(page).toHaveURL(/appointment/);
}