import { faker } from '@faker-js/faker';

export interface CustomerData {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
    confirmPassword: string;
}

export interface ProductPayload {
    title: string;
    price: number;
    description: string;
    image: string;
    category: string;
}

export interface UserPayload {
    email: string;
    username: string;
    password: string;
    name: {
        firstname: string;
        lastname: string;
    };
    address: {
        city: string;
        street: string;
        number: number;
        zipcode: string;
        geolocation: {
            lat: string;
            long: string;
        };
    };
    phone: string;
}

export interface CartPayload {
    userId: number;
    date: string;
    products: Array<{
        productId: number;
        quantity: number;
    }>;
}

export class RandomDataUtil {
    /**
     * Generates a first name.
     * @returns A first name
     */
    static getFirstName(): string {
        return faker.person.firstName();
    }

    /**
     * Generates a last name.
     * @returns A last name
     */
    static getLastName(): string {
        return faker.person.lastName();
    }

    /**
     * Generates a full name.
     * @returns A full name
     */
    static getFullName(): string {
        return faker.person.fullName();
    }

    /**
     * Generates an email address.
     * @returns An email address
     */
    static getEmail(): string {
        return faker.internet.email();
    }

    /**
     * Generates a phone number.
     * @returns A phone number
     */
    static getPhoneNumber(): string {
        return faker.phone.number();
    }

    /**
     * Generates a username.
     * @returns A username
     */
    static getUsername(): string {
        return faker.internet.username();
    }

    /**
     * Generates a password.
     * @param length - Password length
     * @returns A password
     */
    static getPassword(length: number = 10): string {
        return faker.internet.password({ length, memorable: false });
    }

    /**
     * Generates a country.
     * @returns A country
     */
    static getCountry(): string {
        return faker.location.country();
    }

    /**
     * Generates a state.
     * @returns A state
     */
    static getState(): string {
        return faker.location.state();
    }

    /**
     * Generates a city.
     * @returns A city
     */
    static getCity(): string {
        return faker.location.city();
    }

    /**
     * Generates a street.
     * @returns A street
     */
    static getStreet(): string {
        return faker.location.street();
    }

    /**
     * Generates a street address.
     * @returns A street address
     */
    static getStreetAddress(): string {
        return faker.location.streetAddress();
    }

    /**
     * Generates a ZIP code.
     * @returns A ZIP code
     */
    static getZipCode(): string {
        return faker.location.zipCode();
    }

    /**
     * Generates a latitude.
     * @returns A latitude
     */
    static getLatitude(): string {
        return faker.location.latitude().toString();
    }

    /**
     * Generates a longitude.
     * @returns A longitude
     */
    static getLongitude(): string {
        return faker.location.longitude().toString();
    }

    /**
     * Gets the current date.
     * @returns The current date in YYYY-MM-DD format
     */
    static getCurrentDate(): string {
        return faker.date.recent({ days: 1 }).toISOString().split('T')[0];
    }

    /**
     * Gets a recent date.
     * @param days - Number of days in the past
     * @returns A recent date in YYYY-MM-DD format
     */
    static getRecentDate(days: number = 10): string {
        return faker.date.recent({ days }).toISOString().split('T')[0];
    }

    /**
     * Gets a future date.
     * @param years - Number of years in the future
     * @returns A future date in YYYY-MM-DD format
     */
    static getFutureDate(years: number = 1): string {
        return faker.date.future({ years }).toISOString().split('T')[0];
    }

    /**
     * Gets a past date.
     * @param years - Number of years in the past
     * @returns A past date in YYYY-MM-DD format
     */
    static getPastDate(years: number = 1): string {
        return faker.date.past({ years }).toISOString().split('T')[0];
    }

    /**
     * Generates a product name.
     * @returns A product name
     */
    static getProductName(): string {
        return faker.commerce.productName();
    }

    /**
     * Generates a product description.
     * @returns A product description
     */
    static getProductDescription(): string {
        return faker.commerce.productDescription();
    }

    /**
     * Generates a product price.
     * @returns A product price with two decimal places
     */
    static getProductPrice(): string {
        return faker.commerce.price({ min: 1, max: 500, dec: 2 });
    }

    /**
     * Generates a department.
     * @returns A department
     */
    static getDepartment(): string {
        return faker.commerce.department();
    }

    /**
     * Generates an image URL.
     * @returns An image URL
     */
    static getImageUrl(): string {
        return faker.image.url();
    }

    /**
     * Generates a random number.
     * @returns A random integer between 1 and 999
     */
    static getNumber(): number {
        return faker.number.int({ min: 1, max: 999 });
    }

    /**
     * Generates invalid login credentials.
     * @returns Invalid login payload
     */
    static generateInvalidLoginPayload(): { username: string; password: string } {
        return {
            username: this.getUsername(),
            password: this.getPassword(),
        };
    }

    /**
     * Generates a product payload.
     * @returns Product payload
     */
    static generateProductPayload(): ProductPayload {
        return {
            title: this.getProductName(),
            price: Number(this.getProductPrice()),
            description: this.getProductDescription(),
            image: this.getImageUrl(),
            category: this.getDepartment().toLowerCase(),
        };
    }

    /**
     * Generates an updated product payload.
     * @returns Updated product payload
     */
    static generateUpdatedProductPayload(): ProductPayload {
        return {
            ...this.generateProductPayload(),
            title: `Updated ${this.getProductName()}`,
        };
    }

    /**
     * Generates a user payload.
     * @returns User payload
     */
    static generateUserPayload(): UserPayload {
        return {
            email: this.getEmail(),
            username: this.getUsername(),
            password: this.getPassword(),
            name: {
                firstname: this.getFirstName(),
                lastname: this.getLastName(),
            },
            address: {
                city: this.getCity(),
                street: this.getStreet(),
                number: this.getNumber(),
                zipcode: this.getZipCode(),
                geolocation: {
                    lat: this.getLatitude(),
                    long: this.getLongitude(),
                },
            },
            phone: this.getPhoneNumber(),
        };
    }

    /**
     * Generates an updated user payload.
     * @returns Updated user payload
     */
    static generateUserUpdatePayload(): UserPayload {
        return {
            ...this.generateUserPayload(),
            username: `updated-${this.getUsername()}`,
        };
    }

    /**
     * Generates a cart payload.
     * @param userId - User ID
     * @returns Cart payload
     */
    static generateCartPayload(userId: number): CartPayload {
        return {
            userId,
            date: this.getCurrentDate(),
            products: [
                {
                    productId: this.getNumber(),
                    quantity: this.getNumber(),
                },
            ],
        };
    }

    /**
     * Generates an updated cart payload.
     * @param userId - User ID
     * @returns Updated cart payload
     */
    static generateUpdatedCartPayload(userId: number): CartPayload {
        return {
            ...this.generateCartPayload(userId),
            products: [
                {
                    productId: this.getNumber(),
                    quantity: this.getNumber(),
                },
            ],
        };
    }

    /**
     * Generates unique customer registration data.
     * @returns Customer registration data
     */
    static generateCustomerData(): CustomerData {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const safeFirstName = firstName.replace(/[^a-zA-Z]/g, '').toLowerCase();
        const safeLastName = lastName.replace(/[^a-zA-Z]/g, '').toLowerCase();
        const uniqueSuffix = faker.string.alphanumeric(8).toLowerCase();
        const password = faker.internet.password({ length: 12, memorable: false });

        return {
            firstName,
            lastName,
            email: `${safeFirstName}.${safeLastName}.${uniqueSuffix}@example.com`,
            telephone: faker.phone.number({ style: 'international' }),
            password,
            confirmPassword: password,
        };
    }
}
