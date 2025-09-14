import {test, expect} from '@playwright/test';
import * as allure from "allure-js-commons";

class Productspage {
    constructor(page) {
        this.page = page;
        this.searchField = page.getByPlaceholder("Search Product");
        this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
        this.productsMenuLink = page.getByRole('link', { name: 'Products' });
        this.cartsMenuLink = page.getByRole('link', { name: 'Cart' });
        this.addToCartsText = page.locator("#cartModal h4"); //Added!
        this.viewCartOnModal = page.locator("#cartModal .modal-body a");
        this.continueShoppingOnModalBtn = page.locator("#cartModal .modal-footer button");
        
        //view cart page table
        this.productName = page.locator(".productinfo h2 a");
        this.productPrice = page.locator("td[class='cart_price'] p");
        this.productQuantity = page.locator(".cart_quantity button");
        this.cartGrandTotal = page.locator(".cart_total_price");
        this.proceedToCheckout = page.locator(".btn.btn-default.check_out");
        this.checkOutTableHeading = page.locator("table thead tr td") //Returns all 6 headings; ['Item', 'Description', 'Price', 'Quantity', 'Total']
        this.checkOutTableBody = page.locator("table tbody tr td"); //Ignore first column contains image. Needs to be handled better in case there are more than one row. Last item is the remove item 
        this.checkOutAmountTotal = page.locator("tbody tr td:nth-child(4) p:nth-child(1)");
        this.placeOrderBtn = page.locator(".btn.btn-default.check_out");


    }
//https://www.automationexercise.com/products
//Each product div

    async clickProductsMenu() {
        await allure.step('Click the product menu', async()=>{
            await this.productsMenuLink.click();
        })
    }


}
export default Productspage;
