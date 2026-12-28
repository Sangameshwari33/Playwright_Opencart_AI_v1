import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import productSchema from '../../api/schemas/product_api_schema.json';
import userSchema from '../../api/schemas/user_api_schema.json';
import cartSchema from '../../api/schemas/cart_api_schema.json';

dotenv.config();

test.describe('FakeStore JSON Schema Validation', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const ajv = new Ajv({ allErrors: true });

    test('GET - Product response schema @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get product schema sample should return 200').toBe(200);

        const body = await response.json();
        const validate = ajv.compile(productSchema);

        expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
    });

    test('GET - User response schema @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get user schema sample should return 200').toBe(200);

        const body = await response.json();
        const validate = ajv.compile(userSchema);

        expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
    });

    test('GET - Cart response schema @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get cart schema sample should return 200').toBe(200);

        const body = await response.json();
        const validate = ajv.compile(cartSchema);

        expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
    });
});
