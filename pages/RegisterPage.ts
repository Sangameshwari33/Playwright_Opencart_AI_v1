import { Locator, Page } from '@playwright/test';
import { CustomerData } from '../utils/dataGenerator';
import { AccountPage } from './AccountPage';

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly emailField: Locator;
    private readonly telephoneField: Locator;
    private readonly passwordField: Locator;
    private readonly confirmPasswordField: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;

    /**
     * Creates a RegisterPage instance.
     * @param page - Playwright page
     */
    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible labels
        this.heading = page.getByRole('heading', { name: 'Register Account', exact: true });
        this.firstNameField = page.getByLabel('First Name');
        this.lastNameField = page.getByLabel('Last Name');
        this.emailField = page.getByLabel('E-Mail');
        this.telephoneField = page.getByLabel('Telephone');
        this.passwordField = page.getByLabel('Password', { exact: true });
        this.confirmPasswordField = page.getByLabel('Password Confirm');
        this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    }

    /**
     * Checks whether the registration page is displayed.
     * @returns True when the registration heading is visible
     */
    async isRegisterPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible' });
            return await this.heading.isVisible();
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Completes customer registration.
     * @param customer - Unique customer registration data
     * @returns AccountPage instance
     */
    async completeRegistration(customer: CustomerData): Promise<AccountPage> {
        try {
            await this.firstNameField.fill(customer.firstName);
            await this.lastNameField.fill(customer.lastName);
            await this.emailField.fill(customer.email);
            await this.telephoneField.fill(customer.telephone);
            await this.passwordField.fill(customer.password);
            await this.confirmPasswordField.fill(customer.confirmPassword);
            await this.privacyPolicyCheckbox.check();
            await this.continueButton.click();
            return new AccountPage(this.page);
        } catch (error) {
            console.log(`Error completing registration: ${error}`);
            throw error;
        }
    }
}
