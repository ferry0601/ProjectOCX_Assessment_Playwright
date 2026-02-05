class DashboardPage{
    constructor(page){
        this.page = page;
        this.category = page.locator("#itemc");
        this.listProduct = page.locator("#tbodyid");
        // this.titleProduct = page.locator("card-title");
    }

    async goTo(){
        await this.page.goto("https://www.demoblaze.com/");
    }

    async selectCategoty(){
        await this.category.nth(1).click();
    }

    async selectProduct(productname){
        await this.listProduct.first().waitFor(); 
        await this.listProduct.filter({hasText:productname})
        .getByRole("link",{name:productname}).click();

    }


}

module.exports = {DashboardPage};