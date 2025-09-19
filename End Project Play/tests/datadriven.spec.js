import { test, expect } from '@playwright/test';

// Load the data from testdata.json
const testdata = JSON.parse(JSON.stringify(require("../TestDriven.json")));

test('data-driven testing for OrangeHRM', async ({ page }) => {
  // Navigate to the OrangeHRM login page
  await page.goto(testdata.urls.orangeHRMLogin);

  // Verify the login page URL
  await expect(page).toHaveURL(testdata.urls.orangeHRMLogin);

  // Fill in username and password
  await page.getByPlaceholder(testdata.texts.usernamePlaceholder).fill('Admin');
  await page.getByPlaceholder(testdata.texts.passwordPlaceholder).fill('admin123');
  
  // Click on Login button
  await page.getByRole('button', { name: testdata.roles.loginButton }).click();

  // Verify Admin link is clickable and click it
  await page.getByRole('link', { name: testdata.roles.adminLink }).click();

  // Select Admin role from dropdown
  await page.getByRole('textbox').nth(1).click();
  await page.locator('form i').first().click();
  await page.getByRole('option', { name: testdata.roles.adminDropdown }).click();

  // Search for admin by name
  await page.getByPlaceholder(testdata.texts.searchPlaceholder).click();
  await page.getByPlaceholder(testdata.texts.searchPlaceholder).fill('r');
  await page.getByText(testdata.texts.adminSearchText).click();

  // Set status to Enabled and click search
  await page.locator('form i').nth(1).click();
  await page.getByRole('option', { name: testdata.texts.status }).locator('span').click();
  await page.getByRole('button', { name: testdata.roles.searchButton }).click();

  // Navigate to PIM section
  await page.getByRole('link', { name: testdata.roles.pimLink }).click();

  // Search for employee
  await page.getByPlaceholder(testdata.texts.searchPlaceholder).first().click();
  await page.getByPlaceholder(testdata.texts.searchPlaceholder).first().fill('a');
  //await page.getByText(testdata.texts.employeeSearchText).click();

  // Fill Employee ID
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill(testdata.texts.employeeId);

  // Set job title to Freelance
  await page.locator('form i').first().click();
  await page.getByRole('option', { name: testdata.texts.jobTitle }).click();

  // Set employee status to "Current and Past Employees"
  await page.locator('form i').nth(1).click();
  await page.getByText('Current and Past Employees').click();

  // Set department to OrangeHRM
  await page.getByPlaceholder(testdata.texts.searchPlaceholder).nth(1).click();
  await page.getByPlaceholder(testdata.texts.searchPlaceholder).nth(1).fill('a');
 // await page.getByRole('option', { name: testdata.texts.department }).click();

  // Set job title to Account Assistant
  await page.locator('form i').nth(2).click();
  await page.getByText(testdata.texts.role).click();

  // Set company to OrangeHRM
  await page.locator('form i').nth(3).click();
  await page.getByRole('option', { name: testdata.texts.department }).click();

  // Click search to finalize
  await page.getByRole('button', { name: testdata.roles.searchButton }).click();
});
