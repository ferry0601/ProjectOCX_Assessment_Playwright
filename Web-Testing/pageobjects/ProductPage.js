class ProductPage{
    constructor(page){
        this.page = page;
        this.nameProduct = page.locator(".name");
        this.buttonAddCart = page.getByRole("link",{name:"Add to Cart"});
        this.navtoCart = page.locator("#cartur");
    }

    getNameProduct(){
        
        return this.nameProduct;
    }

    async AddtoCart(){
        await this.buttonAddCart.waitFor();
        this.page.once("dialog",dialog=>dialog.accept());
        await this.buttonAddCart.click();
        await this.navtoCart.click();
        
    }


}

module.exports = {ProductPage};