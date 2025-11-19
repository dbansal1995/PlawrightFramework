import {test,expect,Page, Locator} from "@playwright/test"


export class utils
{

page:Page;

constructor(page:Page){
this.page=page;

}

async waitForLocatorVisibility(locator:Locator,time:any){

    locator.waitFor({state:"visible",timeout:time});
}

async clickLocator(locator:Locator){
locator.click();

}

async enterText(locator:Locator,text:string){

    locator.fill(text);
}




}