import { test, expect, Page, Locator } from "@playwright/test"


export class HomePage {

    page: Page;

    private HomeLogo: Locator;
    private MyAccount: Locator;
    private MyAccountMenu: Locator; // more than one element
    private SearchBar: Locator;
    private search_btn: Locator;
    private SearchProductText: Locator;
    private HomeMenuBar: Locator;  // more than one element
    private addToCar_btns: Locator; // more than one element
    private ProductNames: Locator;  // more than one element
    private cart_btn: Locator;
    private shopping_cart_btn: Locator;

    /*  
    
     //Page Factory
    @FindBy(css = "[title='naveenopencart']")
    private WebElement HomeLogo;

    @FindBy(css = "[title='My Account']")
    private WebElement MyAccount;

    @FindBy(css = ".dropdown-menu.dropdown-menu-right a")
    private List<WebElement> MyAccountMenu;

    @FindBy(css = "[name='search']")
    private WebElement SearchBar;

    @FindBy(xpath = "//span[@class='input-group-btn']")
    private WebElement search_btn;

    @FindBy(xpath = "//h1")
    private WebElement SearchProductText;



    @FindBy(css = ".nav.navbar-nav>li>a")
    private List<WebElement> HomeMenuBar;


    //Add Products
    @FindBy(css = ".button-group>button:nth-child(1)")
    private List<WebElement> addToCar_btns;

    @FindBy(css = ".caption a")
    private List<WebElement> ProductNames;

    @FindBy(id = "cart")
    private WebElement cart_btn;

    @FindBy(xpath = "//a[normalize-space()='shopping cart']")
    private WebElement shopping_cart_btn;
    */

    constructor(page: Page) {

        this.page = page;
        this.HomeLogo = page.locator("[title='naveenopencart']");
        this.MyAccount = page.locator("[title='My Account']");
        this.MyAccountMenu = page.locator(".dropdown-menu.dropdown-menu-right a");
        this.SearchBar = page.locator("[name='search']");
        this.search_btn = page.locator("//span[@class='input-group-btn']");
        this.cart_btn = page.locator("#cart");
        this.shopping_cart_btn = page.locator("//a[normalize-space()='shopping cart']");
        this.SearchProductText = page.locator("//h1");
        this.HomeMenuBar = page.locator(".nav.navbar-nav>li>a");
        this.addToCar_btns = page.locator(".button-group>button:nth-child(1)");
        this.ProductNames = page.locator(".caption a");


    }


      public async SelectAndVerifyHomePageLogo() {
        await this.HomeLogo.waitFor({state:"visible"});
        await this.HomeLogo.click();
        expect(this.HomeLogo).toBeVisible;
    }


     public async SelectOptionInMyAccount(option:string) {
        await this.MyAccount.click();

        for (let i = 0; i <await this.MyAccountMenu.count(); i++) {

         const myAccountOption = await this.MyAccountMenu.nth(i).textContent();
           console.log(myAccountOption);
            if (myAccountOption===option) {
                await this.MyAccountMenu.nth(i).click();

            }
        }

        } 

    public async SearchProduct(searchedString:string) {
        await this.SearchBar.click();
        await this.SearchBar.fill(searchedString);
        await this.search_btn.click();
        const fetchedText = await this.SearchProductText.textContent();
        return fetchedText;
    }

    public async MoveToHomeMenuOption(homeMenuOption:string) {

        for (let i = 0; i < await this.HomeMenuBar.count(); i++) {
            const MenuOption = await this.HomeMenuBar.nth(i).textContent();
            if (MenuOption===homeMenuOption) {

                this.HomeMenuBar.nth(i).hover();
                break;
            }


        }

    }

    public async addProduct(Product_name:string) {

        for (let i = 0; i <await this.ProductNames.count(); i++) {

            if (await this.ProductNames.nth(i).textContent()===Product_name) {

                await this.ProductNames.nth(i).click();
                break;
            }

        }

           await this.shopping_cart_btn.waitFor({state:"visible",timeout:5000});
           await this.shopping_cart_btn.click();
       
       

    }


}