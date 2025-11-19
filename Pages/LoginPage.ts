import {test,expect,Page, Locator} from "@playwright/test";
import {UserCredentials} from "../constants/data";
import {utils} from "../CommonUtils/utils"


export class LoginPage extends utils{

   page:Page;
   private emailtextbox:Locator;
   private passwordTextbox:Locator;
   private login_btn:Locator;
   private LoginPageHeading:Locator;
   private alertMessage:Locator
constructor(page:Page){
    super(page);
    this.page=page;
    this.emailtextbox=page.locator("#input-email");
    this.passwordTextbox=page.locator("#input-password");
    this.login_btn=page.locator("[value='Login']");
    this.LoginPageHeading=page.locator("[id='content'] h2:nth-child(1)");
    this.alertMessage=page.locator(".alert.alert-danger.alert-dismissible")
   
}



async launchApplication(url:string){

   await this.page.goto(url);
    
   
    
}

async loginAccount(email:string,password:string){
   await this.emailtextbox.waitFor({state:"visible",timeout:2000})
   await this.emailtextbox.fill(email);
   await this.passwordTextbox.fill(password);
   await this.login_btn.click();
    
}

async verifyLoginHeading(){

   await this.LoginPageHeading.waitFor({state:"visible"});

   expect(await this.LoginPageHeading.allInnerTexts(),"My Account");

}

async verifyAlertMessage(){
const alertMessage=await this.alertMessage.textContent();
return alertMessage;
}


}