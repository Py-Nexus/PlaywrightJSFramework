import{expect, Locator, Page} from '@playwright/test'

export class LoginPage{
    readonly page: Page;
    readonly tryItOutBtn: Locator;
    readonly userNameField : Locator;
    readonly passwordField: Locator;
    readonly loginBtn : Locator;
    readonly logOutBtn: Locator;
    readonly statusMessage: Locator;
    readonly invalidPasswordMessage: Locator;


    constructor(page: Page){
        this.page = page;
        this.tryItOutBtn = page.locator('div:nth-child(2) > .card > .card-footer > div > .btn').first()
        this.userNameField = page.getByRole('textbox', { name: 'Username' });
        this.passwordField = page.getByRole('textbox', { name: 'Password' })
        this.loginBtn = page.getByRole('button', { name: 'Login' })
        this.logOutBtn = page.getByRole('link', { name: 'Logout' })
        this.statusMessage= page.locator('#flash')
        this.invalidPasswordMessage = page.getByText('Your password is invalid!')

    }

    /**
     * To open Login Page
     */
    async gotoLoginPage(){
      await this.tryItOutBtn.click();
    }

    /**
     * To login to the Practice Expand Testing Page
     * @param userName
     * @param password
     */
    async login(userName: string, password: string){
        await this.userNameField.fill(userName);
        await this.passwordField.fill(password);
        await this.loginBtn.click();
    }
    async logout(){
        await this.logOutBtn.click();
    }
}