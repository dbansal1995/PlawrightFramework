import {test,expect,Page,Browser} from "@playwright/test"
import { HomePage } from "../Pages/HomePage"
import { LoginPage } from "../Pages/LoginPage";
import { RegisterPage } from "../Pages/RegisterPage";
import {UserCredentials,RegisterUser,ProductInfo} from "../constants/data"
import { log } from "console";
import { Argon2Algorithm } from "crypto";

test.describe("Smoke Test cases of automationLabs cart",async ()=>{


    let homepage:HomePage;
    let loginpage:LoginPage;
    let registerpage:RegisterPage;
    let page:Page;
    let email:string;
    let flag:boolean=false;;

test.beforeEach(async({page})=>{

    homepage=new HomePage(page);
    loginpage=new LoginPage(page);
    registerpage=new RegisterPage(page);
    
});


test("Verify when user logged in with invalid email",async()=>{

   await loginpage.launchApplication("https://naveenautomationlabs.com/opencart");
    await homepage.SelectAndVerifyHomePageLogo();
    await homepage.SelectOptionInMyAccount('Login');
    await loginpage.loginAccount(UserCredentials.USERNAME,UserCredentials.PASSWORD);
   expect(loginpage.verifyAlertMessage," Warning: No match for E-Mail Address and/or Password.");
});

test('Verify user registered successfully',async()=>{

    await loginpage.launchApplication("https://naveenautomationlabs.com/opencart");
    await homepage.SelectAndVerifyHomePageLogo();
    await homepage.SelectOptionInMyAccount('Register');
    email=await registerpage.AddRegistrationDetails(RegisterUser.FIRST_NAME,RegisterUser.LAST_NAME,RegisterUser.TELEPHONE_NO,RegisterUser.PASSWORD);
    expect(await registerpage.verifyAccountCreation(),"Your Account Has Been Created!")
    flag=true;


});

test('Verify user logged in successfully',async()=>{

    if(!flag) test.skip();
    await loginpage.launchApplication("https://naveenautomationlabs.com/opencart");
    await homepage.SelectAndVerifyHomePageLogo();
    await homepage.SelectOptionInMyAccount('Login');
    await loginpage.loginAccount(email,UserCredentials.PASSWORD);
    expect(loginpage.verifyLoginHeading,"My Account");

})

test.only('Verify search functionality',async()=>{

   await loginpage.launchApplication("https://naveenautomationlabs.com/opencart");
    await homepage.SelectAndVerifyHomePageLogo();
    const productName=await homepage.SearchProduct(ProductInfo.PRODUCT_NAME);
    const splittedText:any=productName?.split('-');
    console.log(splittedText[1].trim());
    
    expect(splittedText[1].trim(),ProductInfo.PRODUCT_NAME);
})









})