export class LoginPage {

    constructor(page) {
        this.page = page;
        this.username=this.page.locator('//input[@name="username"]')
        this.password=this.page.locator('//input[@name="password"]')
    }

    async enterUserName(username) {
       await this.username.fill(username)
    }

    async enterPassword(password) {
       await this.password.fill(password)

    }

}