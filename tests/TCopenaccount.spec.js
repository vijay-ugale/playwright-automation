import { test, expect } from '@playwright/test'

test('openaccount', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/register.htm')

    console.log('open account test case')

    console.log("account updated")

})