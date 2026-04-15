import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  
  await page.getByRole('textbox', { name: 'Enter Email' }).fill('admin@email.com');
  
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('admin@123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByText('Manage', { exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'manage category Manage' }).click();
  const page1 = await page1Promise;
  page1.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.accept("JAVA S2");
  });
  await page1.getByRole('button', { name: 'Add New Category add' }).click();
  await page1.getByRole('cell', { name: 'JAVA S2' }).click();
  await page1.locator('tr:nth-child(12) > td:nth-child(2) > .action-btn').click();
  await page1.getByRole('button', { name: 'Cancel' }).click();
  await page1.locator('tr:nth-child(12) > td:nth-child(2) > .action-btn').click();
  await page1.getByRole('button', { name: 'Delete', exact: true }).click();
  await page1.getByText('Learn Automation CoursesCartManage Manage Courses Manage CategoriesLearn').click();
});