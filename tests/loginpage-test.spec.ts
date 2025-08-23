import {test} from '../fixtures/hooks-fixture';
import {expect} from '@playwright/test';
import loginData from '../data/login-module-data.json';

test.describe('Login Page Test Cases', () => {
test('[Login] Verify that user is able to login with valid credentials',{
    tag: ['@smoke']
}, async({page, loginPage, gotoURL}) =>{

    await test.step('Navigate to the Login Page', async () => {
        await loginPage.gotoLoginPage();
        expect.soft(page.url()).toContain('/login');
    });

    await test.step('Login with valid credentials', async () => {
        // Check if the environment variables are set
        if (!process.env.USER_NAME || !process.env.PASSWORD) {
	        throw new Error("USER_NAME or PASSWORD environment variable is not set");
        }
        await loginPage.login(process.env.USER_NAME, process.env.PASSWORD);
    });

    await test.step('Verify successful login', async () => {
        await expect(loginPage.statusMessage).toContainText('You logged into a secure area!');
        expect.soft(page.url()).toContain('/secure');
    });

    await test.step('Logout from the application', async () => {
        await loginPage.logout();
    });

    await test.step('Verify successful logout', async () => {
        await expect.soft(loginPage.statusMessage).toContainText('You logged out of the secure area');
        await expect.soft(page).toHaveURL('/login');
    });
})

test('[Login] Verify that user is not able to login with invalid password',{
    tag: ['@regression']
}, async({page, loginPage, gotoURL}) =>{

    await test.step('Navigate to the Login Page', async () => {
        await loginPage.gotoLoginPage();
        expect.soft(page.url()).toContain('/login');
    });
    
    await test.step('Login with invalid credentials', async () => {
        // Check if the environment variables are set
        if (!process.env.USER_NAME) {
	    throw new Error("USER_NAME environment variable is not set");
        }
    
        // Perform login with invalid credentials
        await loginPage.login(process.env.USER_NAME, loginData.wrong_password);
    });

    await test.step('Verify unsuccessful login', async () => {
    expect.soft(page.url()).toContain('/login');
    expect.soft(loginPage.invalidPasswordMessage).toContainText('Your password is invalid!');
    });

    
})
});