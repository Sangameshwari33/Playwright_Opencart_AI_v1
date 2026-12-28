import { Locator, Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { RegisterPage } from './RegisterPage';
import { SearchResultsPage } from './SearchResultsPage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly logo: Locator;
    private readonly myAccountMenu: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly searchField: Locator;
    private readonly searchButton: Locator;

    /**
     * Creates a HomePage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS and role selectors
        this.logo = page.locator('#logo');
        this.myAccountMenu = page.locator('#top-links a[title="My Account"]');
        this.registerLink = page.locator('#top-links a[href*="route=account/register"]');
        this.loginLink = page.locator('#top-links a[href*="route=account/login"]');
        this.searchField = page.getByPlaceholder('Search');
        this.searchButton = page.locator('#search button');
    }

    /**
     * Checks whether the homepage is displayed.
     * @returns True when the homepage logo is visible
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            return await this.logo.isVisible();
        } catch (error) {
            console.log(`Error checking homepage: ${error}`);
            return false;
        }
    }

    /**
     * Opens the customer registration page.
     * @returns RegisterPage instance
     */
    async clickRegister(): Promise<RegisterPage> {
        try {
            await this.myAccountMenu.click();
            await this.registerLink.click();
            return new RegisterPage(this.page);
        } catch (error) {
            console.log(`Error opening registration page: ${error}`);
            throw error;
        }
    }

    /**
     * Opens the customer login page.
     * @returns LoginPage instance
     */
    async clickLogin(): Promise<LoginPage> {
        try {
            await this.myAccountMenu.click();
            await this.loginLink.click();
            return new LoginPage(this.page);
        } catch (error) {
            console.log(`Error opening login page: ${error}`);
            throw error;
        }
    }

    /**
     * Searches for a product.
     * @param productName - Product name to search
     * @returns SearchResultsPage instance
     */
    async searchProduct(productName: string): Promise<SearchResultsPage> {
        await this.searchField.fill(productName);
        await this.searchButton.click();
        return new SearchResultsPage(this.page);
    }
}
