import { Locator, Page } from '@playwright/test';
import { HomePage } from './HomePage';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly continueLink: Locator;

    /**
     * Creates a LogoutPage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role selectors
        this.heading = page.getByRole('heading', { name: 'Account Logout', exact: true });
        this.continueLink = page.getByRole('link', { name: 'Continue', exact: true });
    }

    /**
     * Checks whether the logout confirmation page is displayed.
     * @returns True when the logout heading is visible
     */
    async isLogoutPageExists(): Promise<boolean> {
        try {
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking logout page: ${error}`);
            return false;
        }
    }

    /**
     * Continues from logout confirmation to the homepage.
     * @returns HomePage instance
     */
    async clickContinue(): Promise<HomePage> {
        await this.continueLink.click();
        return new HomePage(this.page);
    }
}
