class CheckoutPage{
    constructor(page){
        this.page = page;
        this.listTable = page.locator("#tbodyid tr");
        this.btnOrder = page.getByRole("button",{name:"Place Order"});
        this.inputName = page.getByRole("textbox",{name:"name"});
        this.inputCountry = page.getByRole("textbox",{name:"country"});
        this.inputCity = page.getByRole("textbox",{name:"city"});
        this.inputCreditCard = page.getByRole("textbox",{name:"Credit card"});
        this.inputMonth = page.getByRole('textbox', { name: 'Month' });
        this.inputYear = page.getByRole('textbox', { name: 'Year' });
        this.btnPurchase = page.getByRole('button', { name: 'Purchase' });
        this.verifyPayment = page.locator(".sweet-alert h2");
        this.paymentDetail = page.locator(".text-muted");

    }
    async waitingTable(){
        await this.listTable.first().waitFor({state:'visible'});
    }

    getNameProductCart(){
        return this.listTable;
    }

    async btnPlaceOrder(){
        await this.btnOrder.waitFor();
        await this.btnOrder.click();
    }

    async formPlaceOrder(name,country,city,creditCard,month,year){
        await this.inputName.waitFor();
        await this.inputName.fill(name);
        await this.inputCountry.fill(country);
        await this.inputCity.fill(city);
        await this.inputCreditCard.fill(creditCard);
        await this.inputMonth.fill(month);
        await this.inputYear.fill(year);
        await this.btnPurchase.click();
    }

    getSuccessPayment(){
        return this.verifyPayment;
    }

    async getOrderDetail(){
        await this.verifyPayment.waitFor();
        const text = await this.paymentDetail.textContent();
        console.log(text);
        const orderId = text.split("Amount")[0].replace("Id:", "").trim();
        console.log("Order ID: ",orderId);
    }
}

module.exports = {CheckoutPage};