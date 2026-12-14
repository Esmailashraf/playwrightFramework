import {test,expect} from '@playwright/test';

test.describe("Login Tests",()=>{
test('valid login',async({page})=>{
    await page.goto("https://practice.expandtesting.com")
    await page.pause()
    
    await page.goto("https://practice.expandtesting.com/login")
    await page.reload()
    await page.locator("//input[@id='username']").fill("practice")
   
    await page.getByLabel('Password').fill("SuperSecretPassword!")
   
    let text_in_button= await page.getByRole('button', { name: 'Login' }).textContent()
    console.log("text in button is : "+text_in_button)
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page.locator("//div[@id='flash']")).toContainText("You logged into a secure area!")
    await page.goBack()
    await expect.soft(page).toHaveURL("https://practice.expandtesting.com/login")
})


test.only("search test",async({page})=>{
    await page.goto("https://practice.expandtesting.com")
    await page.getByPlaceholder("Search an example").fill("login")
    await page.locator("//a[normalize-space()='Test Login Page']").click()
    await expect(page).toHaveTitle("Test Login Page for Automation Testing Practice")


})

})