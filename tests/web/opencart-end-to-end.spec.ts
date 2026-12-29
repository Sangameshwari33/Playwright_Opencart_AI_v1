/**
 * Test Case: Complete OpenCart customer shopping journey
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Register a unique customer
 * 3) Verify registration
 * 4) Log out
 * 5) Log in with the created credentials
 * 6) Verify authentication
 * 7) Search for a known product
 * 8) Open product details
 * 9) Add the product to the cart
 * 10) Open the cart
 * 11) Verify the product
 * 12) Verify the quantity
 * 13) Verify the product price
 * 14) Verify the cart total
 * 15) Verify the journey finishes without page errors
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-End shopping flow @master @sanity @regression @e2e @web', async ({
    page,
    homePage,
    registerPage,
    loginPage,
    accountPage,
    logoutPage,
    searchResultsPage,
    productPage,
    cartPage,
}) => {
    test.setTimeout(120_000);

    const customer = RandomDataUtil.generateCustomerData();
    const product = Helper.getProductDetails();
    const pageErrors: string[] = [];

    page.on('pageerror', (error) => {
        pageErrors.push(error.message);
    });

    await test.step('1) Open the application', async () => {
        expect(await homePage.isHomePageExists()).toBeTruthy();
    });

    await test.step('2) Register a new customer with unique data', async () => {
        await homePage.clickRegister();
        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
        await registerPage.completeRegistration(customer);
    });

    await test.step('3) Verify successful registration', async () => {
        expect(await accountPage.isRegistrationSuccessful()).toBeTruthy();
    });

    await test.step('4) Log out', async () => {
        await accountPage.clickContinue();
        await accountPage.clickLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    });

    await test.step('5) Log in again using the created credentials', async () => {
        await logoutPage.clickContinue();
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        await loginPage.login(customer.email, customer.password);
    });

    await test.step('6) Verify successful authentication', async () => {
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('7) Search for a known product', async () => {
        await homePage.searchProduct(product.productName);
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
        expect(await searchResultsPage.isProductPresent(product.productName)).toBeTruthy();
    });

    await test.step('8) Open the product details page', async () => {
        await searchResultsPage.openProduct(product.productName);
        expect(await productPage.isProductPageExists(product.productName)).toBeTruthy();
    });

    await test.step('9) Add the product to the cart', async () => {
        await productPage.addToCart(product.quantity);
        expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
    });

    await test.step('10) Open the shopping cart', async () => {
        await productPage.clickShoppingCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
    });

    await test.step('11) Verify the correct product', async () => {
        expect(await cartPage.getProductName(product.productName)).toContain(product.productName);
    });

    await test.step('12) Verify the quantity', async () => {
        expect(await cartPage.getQuantity(product.productName)).toBe(product.quantity);
    });

    await test.step('13) Verify the product price', async () => {
        expect(await cartPage.getProductPrice(product.productName)).toContain(product.productPrice);
    });

    await test.step('14) Verify the applicable cart total', async () => {
        expect(await cartPage.getCartTotal()).toContain(product.cartTotal);
    });

    await test.step('15) Verify the complete journey finishes without page errors', async () => {
        expect(pageErrors).toEqual([]);
    });

    console.log('✅ ✔️ Completed the OpenCart end-to-end shopping journey successfully!');
});
