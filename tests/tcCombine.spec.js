
import { test, expect } from '@playwright/test'
import { POManager } from '../pageobject/POManager'


//interview question- Sequential and serialization

//npx playwright test tcCombine.spec.js --project=chromium  --headed  --grep @sanity    --- it is to run the sanity or specific test

import testdata from '../utils/data.json' assert{type: 'json'}
import logindata from '../utils/logindata.json' assert {type: 'json'}

//to make the test case serialization
test.describe.parallel('tccombine', () => {

    for (const data of testdata) {
        test(`@sanityregister ${data.username}`, async ({ page }) => {
            const pomanager = new POManager(page)
            const homepage = pomanager.getHomePage()

            await homepage.goTo()
            await homepage.clickOnRegisterLink()

            const registerpage = pomanager.getRegistrationPage(page)
            await registerpage.registerUser
                (
                    data.firstName,
                    data.lastName,
                    data.address,
                    data.city,
                    data.state,
                    data.zipCode,
                    data.phoneNumber,
                    data.ssn,
                    data.username,
                    data.password,
                    data.confirmPassword,

                )
            await registerpage.registerButtonClick()
            await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
            console.log('URL Validated')
            await page.pause();
        })
    }


    //test data bnvyla lagel

    test(`@regressionlogin ${logindata[0].username}`, async ({ page }) => {

        const pomanager = new POManager(page)
        const loginpage = pomanager.getLoginPage()

        await page.goto('https://parabank.parasoft.com/parabank/register.htm')

        await loginpage.enterUserName(logindata[0].username);
        await loginpage.enterPassword(logindata[0].password);

    })
})