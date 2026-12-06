/*import{test, expect } from '@playwright/test'
import { HomePage } from '../pageobject/HomePage'
import { RegistrationPage } from '../pageobject/RegistrationPage'

test('regosterUser', async({page})=>
{
    const homepage = new HomePage(page)
        await homepage.goTo()
        await homepage.clickOnRegisterLink()


    const registerpage = new RegistrationPage(page)
    await registerpage.registerUser(
        'vj','ugale','pune','Hadapsar','Maharashtra','1234567','112233445566','789','js111','asdf','asdf')

   
      await  registerpage.registerButtonClick()
    
})*/

import { test, expect } from '@playwright/test'
import { POManager } from '../pageobject/POManager'

test('register', async ({ page }) => {
    const pomanager = new POManager(page)
    const homepage = pomanager.getHomePage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registerpage = pomanager.getRegistrationPage(page)
    await registerpage.registerUser('vj', 'ugale', 'pune', 'Hadapsar', 'Maharashtra',
        '1234567', '112233445566', '789', 'js111', 'asdf', 'asdf')
    await registerpage.registerButtonClick()
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})