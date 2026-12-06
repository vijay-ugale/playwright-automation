import { HomePage } from "./HomePage";
import { RegistrationPage } from "./RegistrationPage";
import { LoginPage } from "./LoginPage.spec";
//all onbject come here
export class POManager{

    constructor(page)
    {
        this.page=page
        this.HomePage= new HomePage(this.page)
        this.RegistrationPage=new RegistrationPage(this.page)
        this.LoginPage = new LoginPage(this.page)
    }

    getHomePage()
    {
        return this.HomePage
    }

    getRegistrationPage()
    {
        return this.RegistrationPage
    }

    getLoginPage()
    {
        return this.LoginPage
    }
}