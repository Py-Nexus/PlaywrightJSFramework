import{Locator, Page} from '@playwright/test'

export class HomePage{
    readonly page: Page;
    readonly logOutBtn: Locator;
    readonly brandLogo: Locator;
    

    constructor(page: Page){
        this.page = page;
        this.brandLogo = page.getByRole('link', { name: 'SUT' })
    }

    /**
     * To open URL into browser
     */
    async gotoHomePage(){
        if (!process.env.BASE_URL) {
          throw new Error('BASE_URL environment variable is not defined');
        }
          // Navigate to the login page
          
        await this.page.goto(`${process.env.BASE_URL}`);
        
      }
}