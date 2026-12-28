export interface ProductDetails {
    productName: string;
    quantity: string;
    productPrice: string;
    cartTotal: string;
}

export class Helper {
    /**
     * Gets the known product details used by the web scenario.
     * @returns Known product details
     */
    static getProductDetails(): ProductDetails {
        const totalPrice = process.env.TOTAL_PRICE || '$602.00';

        return {
            productName: process.env.PRODUCT_NAME || 'MacBook',
            quantity: process.env.PRODUCT_QUANTITY || '1',
            productPrice: totalPrice,
            cartTotal: totalPrice,
        };
    }
}
