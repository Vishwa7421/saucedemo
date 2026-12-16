
class Inventory {
    constructor(page) {
        this.page = page;

        // Locators
        this.inventoryItems = page.locator('.inventory_item');
        this.sortDropdown = page.locator('.product_sort_container');
        this.itemPrice = page.locator('.inventory_item_price');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    // Get product locator
    getProductLocator(productName) {
        return this.inventoryItems.filter({
            has: this.page.locator('.inventory_item_name', {
                hasText: productName
            })
        });
    }

    // Add product to cart
    async addproducttocart(productName) {
        const productLocator = this.getProductLocator(productName);

        await productLocator.getByRole('button', {
            name: 'Add to cart'
        }).click();
    }

    // Get cart count
    async getcartcount() {
        if (await this.cartBadge.count() === 0) {
            return 0;
        }

        return Number(await this.cartBadge.textContent());
    }

    // Sort products
    async sortProducts(sortOption) {
        await this.sortDropdown.selectOption(sortOption);
    }

    // Get product prices
    async getProductPrices() {
        const prices = await this.itemPrice.allTextContents();

        return prices.map(price =>
            Number(price.replace('$', '').trim())
        );
    }
}

module.exports = { Inventory };
