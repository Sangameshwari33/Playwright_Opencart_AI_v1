import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating?: {
        rate: number;
        count: number;
    };
}

function assertProductShape(product: Product): void {
    expect(typeof product.id, 'Product id should be a number').toBe('number');
    expect(typeof product.title, 'Product title should be a string').toBe('string');
    expect(typeof product.price, 'Product price should be a number').toBe('number');
    expect(typeof product.category, 'Product category should be a string').toBe('string');
    expect(typeof product.image, 'Product image should be a string').toBe('string');
}

test.describe('FakeStore Products API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test('GET - All products @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

        expect(response.status(), 'Get all products should return 200').toBe(200);

        const body = await response.json() as Product[];

        expect(Array.isArray(body), 'Products response should be an array').toBeTruthy();
        expect(body.length, 'Products response should not be empty').toBeGreaterThan(0);
        body.forEach(assertProductShape);
    });

    test('GET - Product by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get product by ID should return 200').toBe(200);

        const body = await response.json() as Product;

        expect(body.id, 'Returned product ID should match requested ID').toBe(PRODUCT_ID);
        assertProductShape(body);
    });

    test('GET - Products with limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Limited products request should return 200').toBe(200);

        const body = await response.json() as Product[];

        expect(Array.isArray(body), 'Limited products response should be an array').toBeTruthy();
        expect(body.length, 'Limited products count should match requested limit').toBe(LIMIT);
    });

    test('GET - Products sorted ascending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Ascending products request should return 200').toBe(200);

        const body = await response.json() as Product[];
        const ids = body.map((product) => product.id);

        expect(ids, 'Product IDs should be sorted ascending').toEqual([...ids].sort((a, b) => a - b));
    });

    test('GET - Products sorted descending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Descending products request should return 200').toBe(200);

        const body = await response.json() as Product[];
        const ids = body.map((product) => product.id);

        expect(ids, 'Product IDs should be sorted descending').toEqual([...ids].sort((a, b) => b - a));
    });

    test('GET - All product categories @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);

        expect(response.status(), 'Get categories should return 200').toBe(200);

        const body = await response.json() as string[];

        expect(Array.isArray(body), 'Categories response should be an array').toBeTruthy();
        expect(body.length, 'Categories response should not be empty').toBeGreaterThan(0);
        body.forEach((category) => expect(typeof category).toBe('string'));
    });

    test('GET - Products by category @master @sanity @api', async ({ request }) => {
        const category = 'electronics';
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', category);
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get products by category should return 200').toBe(200);

        const body = await response.json() as Product[];

        expect(Array.isArray(body), 'Category products response should be an array').toBeTruthy();
        expect(body.length, 'Category products response should not be empty').toBeGreaterThan(0);
        body.forEach((product) => {
            expect(product.category, 'Every product should belong to requested category').toBe(category);
        });
    });

    test('POST - Create product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });

        expect(response.status(), 'Create product should return 201').toBe(201);

        const body = await response.json() as Product;

        expect(body.id, 'Created product should have an ID').toBeTruthy();
        expect(body.title, 'Created product title should match').toBe(payload.title);
        expect(body.price, 'Created product price should match').toBe(payload.price);
        expect(body.category, 'Created product category should match').toBe(payload.category);
    });

    test('PUT - Update product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });

        expect(response.status(), 'Update product should return 200').toBe(200);

        const body = await response.json() as Product;

        expect(body.id, 'Updated product ID should match requested ID').toBe(PRODUCT_ID);
        expect(body.title, 'Updated product title should match').toBe(payload.title);
        expect(body.price, 'Updated product price should match').toBe(payload.price);
    });

    test('DELETE - Delete product @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.delete(`${BASE_URL}${route}`);

        expect(response.status(), 'Delete product should return 200').toBe(200);

        const body = await response.json() as Product;

        expect(body.id, 'Deleted product ID should match requested ID').toBe(PRODUCT_ID);
    });
});
