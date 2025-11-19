import { test, expect, Page, Locator } from "@playwright/test"


export class ShoopingCartPage {

    page: Page;

    private RegisterAccountHeading: Locator;
    private firstName: Locator;
    private lastName: Locator; // more than one element
    private password: Locator;
    private Confirmpassword: Locator;
    private email: Locator;
    private Telephone: Locator;  // more than one element
    private Privacycheckbox: Locator; // more than one element
    private Submit_btn: Locator;  // more than one element
    private alert: Locator;
    private InvalidFirstNameToolTip: Locator;
    private AccountCreationTooltip: Locator;



    constructor(page: Page) {

        this.page = page;
        this.RegisterAccountHeading = page.locator("h1");
        this.firstName = page.locator("#input-firstname");
        this.lastName = page.locator("#input-lastname");
        this.password = page.locator("#input-password");
        this.Confirmpassword = page.locator("#input-confirm");
        this.email = page.locator("#input-email");
        this.Telephone = page.locator("#input-telephone");
        this.Privacycheckbox = page.locator("[name='agree']");
        this.Submit_btn = page.locator("input[type=submit]");
        this.alert = page.locator(".alert.alert-danger.alert-dismissible");
        this.InvalidFirstNameToolTip = page.locator("#input-firstname+div");
        this.AccountCreationTooltip = page.locator("h1");

    }


    async AddRegistrationDetails(name: string, last_Name: string, TelephoneNo: string, PasswordValue: string) {


        this.firstName.fill(name);
        this.lastName.fill(last_Name);
        const email=name + last_Name + "@gmail.com"
        this.email.fill(name + last_Name + "@gmail.com");

        this.Telephone.fill(TelephoneNo);
        this.password.fill(PasswordValue);
        this.Confirmpassword.fill(PasswordValue);
        this.Privacycheckbox.click();
        this.Submit_btn.click();
        return email;
    }

    async returnAlertMessage() {

        const alert_message = this.alert.textContent();
        return alert_message;

    }

    public async returnErrorMessage() {

        const InvalidFirstNameMsg = this.InvalidFirstNameToolTip.textContent();
        return InvalidFirstNameMsg;

    }

    public async verifyAccountCreation() {
        //Your Account Has Been Created!
        this.AccountCreationTooltip.waitFor({ state: "visible" });
        return this.AccountCreationTooltip.textContent();

    }



} 