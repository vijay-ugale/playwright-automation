import { test, expect } from '@playwright/test'

test('openaccountnew', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/register.htm')

    console.log('open account new test case')

})