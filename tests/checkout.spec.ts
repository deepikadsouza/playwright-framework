import {test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('User should complete a successful checkout', async ({ page })=>{
    const loginPage=new LoginPage(page);
    const checkoutPage =new CheckoutPage(page);

    //login
    await page.goto('https://www.saucedemo.com/');
    await loginPage.login('standard_user', 'secret_sauce');

    //Add an item to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();

    //complete Checkout info
    await checkoutPage.fillInformation('Deepika','Dsouza','560001');

    //finish
    await checkoutPage.completeCheckout();

    //verify Success
    await expect(checkoutPage.successMessage).toHaveText('Thank you for your order!');
  
});
