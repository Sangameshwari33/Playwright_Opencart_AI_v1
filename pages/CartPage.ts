import { Locator, Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly cartTotals: Locator;

    /**
     * Creates a CartPage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role and CSS selectors
        this.heading = page.getByRole('heading', { name: /^Shopping Cart/ });
        this.cartTotals = page.locator('table.table-bordered').last().locator('tbody tr');
    }

    /**
     * Checks whether the shopping cart page is displayed.
     * @returns True when the shopping cart heading is visible
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible' });
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking cart page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product name from the cart.
     * @param productName - Product name
     * @returns Product name text
     */
    async getProductName(productName: string): Promise<string> {
        const productRow = this.page.locator('table.table-bordered tbody tr').filter({ hasText: productName });
        return await productRow.locator('td').nth(1).innerText();
    }

    /**
     * Gets the product quantity from the cart.
     * @param productName - Product name
     * @returns Quantity value
     */
    async getQuantity(productName: string): Promise<string> {
        const productRow = this.page.locator('table.table-bordered tbody tr').filter({ hasText: productName });
        return await productRow.locator('input[name^="quantity"]').inputValue();
    }

    /**
     * Gets the product unit price from the cart.
     * @param productName - Product name
     * @returns Product unit price text
     */
    async getProductPrice(productName: string): Promise<string> {
        const productRow = this.page.locator('table.table-bordered tbody tr').filter({ hasText: productName });
        return await productRow.locator('td').nth(4).innerText();
    }

    /**
     * Gets the applicable cart total.
     * @returns Cart total text
     */
    async getCartTotal(): Promise<string> {
        const totalRow = this.cartTotals.filter({ hasText: 'Total:' });
        return await totalRow.locator('td').last().innerText();
    }
}
