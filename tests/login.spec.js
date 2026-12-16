// // @ts-check
// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });


const{ test, expect } = require('@playwright/test');
const { loginpage } = require('../pages/loginpage');
const userData = require('../data/user');
const constantData = require('../data/constant');

let loginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new loginpage(page);
    await loginPage.open();
});

test('user can login with valid credentials @smoke', async ({ page }) => {
await loginPage.login(userData.validUser.username, userData.validUser.password);
await expect(page).toHaveURL((constantData.url.inventory));
await expect(page.locator('//span[@class="title"]')).toHaveText((constantData.text.producttitle));
});