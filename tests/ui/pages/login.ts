
import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly image_logo: Locator;

    readonly url: string = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

    constructor(page: Page) {
        this.page = page;

        this.username = page.locator("//input[@placeholder='Username']");
        this.password = page.locator("//input[@placeholder='Password']");
        this.loginButton = page.locator("//button[@type='submit']");
        this.image_logo = page.locator("//img[@alt='client brand banner']");
    }

    async goto(): Promise<void> {
        await this.page.goto(this.url);
    }

    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async verifyLogoIsVisible(): Promise<void> {
        await expect(this.image_logo).toBeVisible();
    }
}
