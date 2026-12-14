
import { test } from '@playwright/test';
import {poManagerPage} from '../pages/poManager';
import userLoginData from '../../../testData/userLogin.json' ;
let poManager: poManagerPage;

test.describe('Login Tests', () => {
    let parsedData= JSON.parse(JSON.stringify(userLoginData));
    let expectedUrl: string = 'https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index';

    test.beforeEach(async ({ page }) => {
        poManager = new poManagerPage(page);
       
        await poManager.getLoginPage().goto();
    });

    test('TC_LOGIN_001 - Successful login with valid credentials', async () => {

        await poManager.getLoginPage().login(parsedData.username, parsedData.password);

        await poManager.getHomePage().assertUrl(expectedUrl);

    });

});
