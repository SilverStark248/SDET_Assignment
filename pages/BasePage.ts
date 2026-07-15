import { Page, Locator } from '@playwright/test';

export class BasePage {
    protected page: Page;
    private emailInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.locator('input[type="email"]');
        this.passwordInput = page.locator('input[type="password"]');
        this.loginButton = page.locator('button:has-text("Sign in"), button[type="submit"]');
    }

    async navigateToLogin() {
        await this.page.goto('https://www.automationanywhere.com/products/enterprise/community-edition');
    }

    async login(email: string, pass: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(pass);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}