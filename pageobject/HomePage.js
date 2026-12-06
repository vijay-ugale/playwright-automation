
export class HomePage {

    constructor(page) {
        this.page = page;

    }

    async goTo() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');
    }

    async clickOnRegisterLink() {
        this.registerLink = this.page.getByRole('link', {
            name: 'Register'
        });
        await this.registerLink.click();
    }
}