import { test, expect, Page, Locator } from "@playwright/test"


export class ShoopingCartPage {

    page: Page;

    
    /* 
    //Page Factory WebElements
    @FindBy(css = "a[class='btn btn-primary']")
    private WebElement Checkout_btn;

    @FindBy(xpath = "(//tbody//tr[4]//td[2])[2]")
    private WebElement total_value;


    public void select_checkout_btn() {
        Checkout_btn.click();
    }

    public String total_value_value() {
        return total_value.getText();
    }

 */


    constructor(page: Page) {
        this.page=page;



    }


    



} 