const {test, expect} = require("@playwright/test");
const {DashboardPage} = require("../pageobjects/DashboardPage");
const {ToolsUtils} = require('../utils/ToolsUtils');
const {ProductPage} = require('../pageobjects/ProductPage');
const {CheckoutPage} = require("../pageobjects/CheckoutPage");


test("End to End Testing checkout product",async({page})=>
{
    const productname = "MacBook air";
    const successin = "Thank you for your purchase!";
    const fullname = "ferr";
    const country = "Indonesia";
    const city = "jakarta";
    const creditCard = "29384729421";
    const month = "1";
    const year = "2033";

    const dashboardPage = new DashboardPage(page);
    const toolsUtils = new ToolsUtils(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    await dashboardPage.goTo();
    await dashboardPage.selectCategoty();
    await dashboardPage.selectProduct(productname);

    await expect(productPage.getNameProduct()).toContainText(productname);
    // await page.pause();
    await productPage.AddtoCart();
    await checkoutPage.waitingTable();
    await expect(checkoutPage.getNameProductCart().last()).toContainText(productname);
    await toolsUtils.takeScreenshot("productVIsible");
    await checkoutPage.btnPlaceOrder();
    await checkoutPage.formPlaceOrder(fullname,country,city,creditCard,month,year);
    await expect(checkoutPage.getSuccessPayment()).toContainText(successin);
    await toolsUtils.takeScreenshot("struckPayment");
    await checkoutPage.getOrderDetail();
    
    
    
    
});