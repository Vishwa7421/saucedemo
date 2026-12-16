// @ts-check
const { test, expect } = require("@playwright/test");

const { loginpage } = require("../pages/loginpage");
const Inventory = require("../pages/inventorylink");
const Cart = require("../pages/Cartpage");
const constant = require("../data/constant");
const { type } = require("node:os");
/**@type {loginpage} */
let loginPage;

/**@type {Inventory} */
let inventorylink;

/**@type {Cart} */
let cart;

test.beforeEach(async ({ page }) => {
  loginPage = new loginpage(page);
    inventorylink = new Inventory(page);

  await loginPage.open();
  await loginPage.login(constant.user.validUser.username, constant.user.validUser.password);

});

test("user can add products to cart and navigate to cart page", async ({ page }) => {
  await inventorylink.addproducttocart(constant.text.sauceLabsBackpackText);
  await inventorylink.addproducttocart(constant.text.sauceLabsBikeLightText);   
});