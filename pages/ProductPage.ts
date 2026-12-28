import { Locator, Page } from '@playwright/test';
import { CartPage } from './CartPage';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly quantityField: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;
    private readonly shoppingCartLink: Locator;

    /**
     * Creates a ProductPage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and CSS selectors
        this.quantityField = page.locator('#input-quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true });
        this.successAlert = page.locator('.alert-success');
        this.shoppingCartLink = this.successAlert.getByRole('link', { name: 'shopping cart', exact: true });
    }

    /**
     * Checks whether the expected product details page is displayed.
     * @param productName - Product name
     * @returns True when the product heading is visible
     */
    async isProductPageExists(productName: string): Promise<boolean> {
        try {
            const heading = this.page.getByRole('heading', { name: productName, exact: true });
            await heading.waitFor({ state: 'visible' });
            return await heading.isVisible();
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }

    /**
     * Sets the required quantity and adds the product to the cart.
     * @param quantity - Quantity to add
     */
    async addToCart(quantity: string): Promise<void> {
        try {
            await this.quantityField.fill(quantity);
            await this.addToCartButton.click();
        } catch (error) {
            console.log(`Error adding product to cart: ${error}`);
            throw error;
        }
    }

    /**
     * Checks whether the product-added confirmation is visible.
     * @returns True when the success alert is visible
     */
    async isSuccessMessageVisible(): Promise<boolean> {
        try {
            await this.successAlert.waitFor({ state: 'visible' });
            return await this.successAlert.isVisible();
        } catch (error) {
            console.log(`Error checking product-added confirmation: ${error}`);
            return false;
        }
    }

    /**
     * Opens the shopping cart from the success alert.
     * @returns CartPage instance
     */
    async clickShoppingCart(): Promise<CartPage> {
        await this.shoppingCartLink.click();
        return new CartPage(this.page);
    }
}
