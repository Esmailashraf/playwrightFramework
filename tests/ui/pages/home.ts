import {expect,type Page} from '@playwright/test';
export class HomePage{
    readonly page:Page;
    constructor(page:Page){
        this.page=page;
    }
    async assertUrl(expectedUrl:string):Promise<void>{
        await expect.soft(this.page).toHaveURL(expectedUrl);
    }
}