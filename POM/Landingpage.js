import {test, expect} from '@playwright/test';
import * as allure from "allure-js-commons";

class Landingpage {
    constructor(page) {
        this.page = page;
        this.homeMenu = page.getByRole('link', { name: 'Home' });
        this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' })
    }

    async navigate(url) {
        await allure.step('Navigate to url', async()=>{
            await this.page.goto(url);
        })
    }
    async confirmUrlOpened(url) {
        await allure.step('Verify url launched successfully', async()=>{
            await expect(this.page).toHaveURL(url);
            await expect(this.homeMenu).toBeVisible();
        })
    }
    async clickSignupBtn() {
        await allure.step('Click the signup button', async()=>{
            await this.signupLoginLink.click();
        })
    }

}
export default Landingpage;

//Allure 
//https://allurereport.org/docs/playwright/

