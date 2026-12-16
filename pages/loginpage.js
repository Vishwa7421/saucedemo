class loginpage {
    constructor(page) {
        this.page = page;
        this.baseUrl = process.env.BASE_URL;
        //locators
        this.usernameInput = page.locator('//input[@placeholder="Username"]');
        this.passwordInput = page.locator('//input[@placeholder="Password"]');
        this.loginButton = page.locator('//input[@value="Login"]');

    }
    async open() {
        console.log('Opening login page');
        await this.page.goto(this.baseUrl);
        console.log('Login page opened');
    }
    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

module.exports = { loginpage };