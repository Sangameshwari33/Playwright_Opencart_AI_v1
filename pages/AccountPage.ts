import { Locator, Page } from '@playwright/test';
import { LogoutPage } from './LogoutPage';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly registrationHeading: Locator;
    private readonly accountHeading: Locator;
    private readonly continueLink: Locator;
    private readonly logoutLink: Locator;

    /**
     * Creates an AccountPage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with role and CSS selectors
        this.registrationHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!', exact: true });
        this.accountHeading = page.locator('#content').getByRole('heading', { name: 'My Account', exact: true });
        this.continueLink = page.getByRole('link', { name: 'Continue', exact: true });
        this.logoutLink = page.locator('#column-right').getByRole('link', { name: 'Logout', exact: true });
    }

    /**
     * Checks whether registration succeeded.
     * @returns True when the account-created heading is visible
     */
    async isRegistrationSuccessful(): Promise<boolean> {
        try {
            return await this.registrationHeading.isVisible();
        } catch (error) {
            console.log(`Error checking registration result: ${error}`);
            return false;
        }
    }

    /**
     * Continues from the account-created page to the account dashboard.
     * @returns AccountPage instance
     */
    async clickContinue(): Promise<AccountPage> {
        await this.continueLink.click();
        return new AccountPage(this.page);
    }

    /**
     * Checks whether the authenticated account dashboard is displayed.
     * @returns True when the My Account heading is visible
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            return await this.accountHeading.isVisible();
        } catch (error) {
            console.log(`Error checking account page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the logout page.
     * @returns LogoutPage instance
     */
    async clickLogout(): Promise<LogoutPage> {
        await this.logoutLink.click();
        return new LogoutPage(this.page);
    }
}
