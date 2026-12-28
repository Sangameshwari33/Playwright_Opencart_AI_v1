import { Locator, Page } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;

    /**
     * Creates a SearchResultsPage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role selectors
        this.heading = page.getByRole('heading', { name: /Search -/ });
    }

    /**
     * Checks whether search results are displayed.
     * @returns True when the search heading is visible
     */
    async isSearchResultsPageExists(): Promise<boolean> {
        try {
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking search results page: ${error}`);
            return false;
        }
    }

    /**
     * Checks whether the expected product is present.
     * @param productName - Product name
     * @returns True when the product is visible
     */
    async isProductPresent(productName: string): Promise<boolean> {
        const productLink = this.page.getByRole('link', { name: productName, exact: true });
        return await productLink.first().isVisible();
    }

    /**
     * Opens the expected product details page.
     * @param productName - Product name
     * @returns ProductPage instance
     */
    async openProduct(productName: string): Promise<ProductPage> {
        await this.page.getByRole('link', { name: productName, exact: true }).first().click();
        return new ProductPage(this.page);
    }
}
