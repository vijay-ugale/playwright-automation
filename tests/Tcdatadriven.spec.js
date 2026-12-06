import { test, expect } from '@playwright/test'
import { POManager } from '../pageobject/POManager'


import testdata from '../utils/data.json' assert{type:'json'}

for(const data of testdata)
{
test(`register ${data.username}`, async ({ page }) => {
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
