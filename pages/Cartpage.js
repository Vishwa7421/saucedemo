class Cart {
    constructor(page) {
        // 
        this.cartLink=page.locator('[data-test="shopping-cart-link"]');
    }
    
    async goToCart() {
        await this.cartLink.click();
    }
    async getallCartItems() {
        const cartItems = await this.cartLink.locator('.cart_item').allTextContents();
        return cartItems;
    }
}
module.exports = { Cart };