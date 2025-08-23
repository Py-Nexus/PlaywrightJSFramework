import { expect } from '@playwright/test';
import {test as baseTest} from '../fixtures/pom-fixture';

type HooksFixturesType = {
    gotoURL: any;
}

export const test = baseTest.extend<HooksFixturesType>({
    gotoURL: async({homePage}, use) => {
        await test.step('Navigate to the Application URL', async () => {
        await homePage.gotoHomePage();
        await expect.soft(homePage.brandLogo).toHaveScreenshot('Brand-Logo.png',{
             maxDiffPixelRatio: 0.02, // 2% of pixels can differ
        });
        await use();
        });
    }
})