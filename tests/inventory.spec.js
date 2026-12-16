// @ts-check
const { test, expect } = require("@playwright/test");

const { loginpage } = require("../pages/loginpage");
const Inventory = require("../pages/inventorylink");
const constant = require("../data/constant");
const { type } = require("node:os");
/**@type {loginpage} */
let loginPage;

/**@type {Inventory} */
let inventoryPage;

test.beforeEach(async ({ page }) => {
  loginPage = new loginpage(page);
  inventoryPage = new Inventory(page);

  await loginPage.open();
});

// Test 1: Add products to cart
test("card badge updates when adding products", async () => {
  await inventoryPage.addproducttocart(constant.text.sauceLabsBackpackText);

  await inventoryPage.addproducttocart(constant.text.sauceLabsBikeLightText);

  const cartCount = await inventoryPage.getcartcount();

  expect(cartCount).toBe(2);
});

// Test 2: Sort products by price low to high
test("products can be sorted by price low to high", async () => {
  await inventoryPage.sortProducts(constant.sortOptions.pricelowToHigh);

  const sortedPrices = await inventoryPage.getProductPrices();

  expect(sortedPrices).toEqual([7.99, 9.99, 15.99, 15.99, 29.99, 49.99]);
});
