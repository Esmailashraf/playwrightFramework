import { LoginPage } from './login';
import { HomePage } from './home';
import { type Page } from '@playwright/test';
export class poManagerPage {
    readonly page: Page;
    readonly loginPage: LoginPage;
    readonly homePage: HomePage;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.homePage = new HomePage(page);
    }
    getLoginPage(): LoginPage {
        return this.loginPage;
    }
    getHomePage(): HomePage {
        return this.homePage;
    }
}