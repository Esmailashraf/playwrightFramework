
import { test } from '@playwright/test';
import { LoginPage } from '../pages/login';
import { HomePage } from '../pages/home';

test.describe('Login Tests', () => {

    let loginPage: LoginPage;
    let homePage: HomePage;
    let expectedUrl: string = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index';

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        homePage = new HomePage(page);
        await loginPage.goto();
    });

    test('TC_LOGIN_001 - Successful login with valid credentials', async () => {

        await loginPage.login('Admin', 'admin123');

        await homePage.assertUrl(expectedUrl);

    });

});
