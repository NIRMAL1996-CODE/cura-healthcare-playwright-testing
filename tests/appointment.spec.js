// import { test, expect } from '@playwright/test';
// import { login } from './login';

// test('Verify User Can Book An Appointment', async ({ page }) => {

//  await login(page);

//   await expect(page.locator('h2')).toHaveText('Make Appointment');

//   await page.locator('#combo_facility').selectOption('Tokyo CURA Healthcare Center');

//   await page.locator('#chk_hospotal_readmission').check();

//   await page.locator('#radio_program_medicaid').check();

//   //await page.getByPlaceholder('#txt_visit_date').fill('15/07/2026');
//   // await page.locator('.glyphicon glyphicon-calendar').click();
//   await page.getByPlaceholder('dd/mm/yyyy').fill('15/07/2026');
// await page.getByPlaceholder('dd/mm/yyyy').press('Tab');
// await page.getByRole('textbox', { name: 'Comment' })
//   .fill('Regular health checkup');
//   // await page.getByRole('textbox',{name:'Comment'}).click();
//   // await page.getByRole('textbox',{name:'Comment'}).fill('Regular health checkup');

//   await page.getByRole('button', {name:'Book Appointment'}).click();

//   await expect(page).toHaveURL(/appointment\.php#summary/);


//    console.log(page.url());
//   // await expect(page.locator('h2')).toHaveText('Appointment Confirmation');
//   // await page.getByRole('link', {name:'Go To Homepage'}).click();
// // 

// });

import { test, expect } from '@playwright/test';
import { login } from './login';

test('Verify User Can Book An Appointment', async ({ page }) => {

  await login(page);

  await expect(page.locator('h2'))
    .toHaveText('Make Appointment');

  await page.locator('#combo_facility')
    .selectOption('Tokyo CURA Healthcare Center');

  await page.locator('#chk_hospotal_readmission')
    .check();

  await page.locator('#radio_program_medicaid')
    .check();

  // Date picker
  await page.getByPlaceholder('dd/mm/yyyy').click();

  await page.getByRole('cell', { name: '15', exact: true })
    .click();

  // Comment
  await page.getByRole('textbox', { name: 'Comment' })
    .fill('Regular health checkup');

  // Book
  await page.getByRole('button', { name: 'Book Appointment' })
    .click();

  await expect(page)
    .toHaveURL(/appointment\.php#summary/);

  await expect(page.locator('h2'))
    .toHaveText('Appointment Confirmation');
});

// Issue:
// The appointment form was not submitting because the date entered using .fill() was only changing the input value. The CURA website calendar validation was not triggered, so the application considered the date invalid and stayed on /#appointment.

// Solution:
// Instead of directly filling the date field, we selected the date from the calendar UI by clicking the date cell. This triggered the actual calendar event (JavaScript validation), making the date valid and allowing the appointment form to submit successfully.