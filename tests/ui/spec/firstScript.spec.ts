import {test,expect} from '@playwright/test';

test.describe("Login Tests",()=>{
test('valid login',async({page})=>{
    await page.goto("https://practice.expandtesting.com/login")
    await page.locator("//input[@id='username']").fill("practice")
    // await page.locator("//input[@id='password']").fill("SuperSecretPassword!")
    //get by label 
    await page.getByLabel('Password').fill("SuperSecretPassword!")
    // get by role 
    // await page.locator("//button[@id='submit-login']").click()
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page.locator("//div[@id='flash']")).toContainText("You logged into a secure area!")
})
// for run only this test case we can use test.only()
//  instead of test() in the below test case
// test.only('invalid login',async({page})=>{
test('invalid login',async({page})=>{

    await page.goto("https://practice.expandtesting.com/login")
    await page.locator("//input[@id='username']").fill("practice")
    await page.locator("//input[@id='password']").fill("SuperSecretPassword")
    await page.locator("//button[@id='submit-login']").click()
    await expect(page.locator("//div[@id='flash']")).toContainText("Your password is invalid!")
})

test.only("search test",async({page})=>{
    await page.goto("https://practice.expandtesting.com")
    // get by placeholder
    await page.getByPlaceholder("Search an example").fill("login")
    await page.locator("//a[normalize-space()='Test Login Page']").click()
    await expect(page).toHaveTitle("Test Login Page for Automation Testing Practice")


})

})