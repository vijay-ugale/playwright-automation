import { test,expect} from '@playwright/test'
import { POManager } from '../pageobject/POManager'

//test data bnvyla lagel
import logindata from '../utils/logindata.json' assert {type:'json'}

test(`login ${logindata[0].username}`,async ({ page }) => {

    const pomanager = new POManager(page)
    const loginpage = pomanager.getLoginPage()

    await page.goto('https://parabank.parasoft.com/parabank/register.htm')

    await loginpage.enterUserName(logindata[0].username);
    await loginpage.enterPassword(logindata[0].password);

})

