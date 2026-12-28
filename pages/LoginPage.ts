import { Locator, Page } from '@playwright/test';
import { AccountPage } from './AccountPage';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly emailField: Locator;
    private readonly passwordField: Locator;
    private readonly loginButton: Locator;

    /**
     * Creates a LoginPage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible labels
        this.heading = page.getByRole('heading', { name: 'Returning Customer', exact: true });
        this.emailField = page.getByLabel('E-Mail Address');
        this.passwordField = page.getByLabel('Password', { exact: true });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }

    /**
     * Checks whether the login page is displayed.
     * @returns True when the Returning Customer heading is visible
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Logs in with customer credentials.
     * @param email - Customer email
     * @param password - Customer password
     * @returns AccountPage instance
     */
    async login(email: string, password: string): Promise<AccountPage> {
        try {
            await this.emailField.fill(email);
            await this.passwordField.fill(password);
            await this.loginButton.click();
            return new AccountPage(this.page);
        } catch (error) {
            console.log(`Error logging in: ${error}`);
            throw error;
        }
    }
}
