import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface Cart {
    id: number;
    userId: number;
    date: string;
    products: Array<{
        productId: number;
        quantity: number;
    }>;
}

test.describe('FakeStore Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID ?? 1);
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);
    const START_DATE = process.env.START_DATE || '2019-12-10';
    const END_DATE = process.env.END_DATE || '2020-10-10';

    test('GET - All carts @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

        expect(response.status(), 'Get all carts should return 200').toBe(200);

        const body = await response.json() as Cart[];

        expect(Array.isArray(body), 'Carts response should be an array').toBeTruthy();
        expect(body.length, 'Carts response should not be empty').toBeGreaterThan(0);
    });

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get cart by ID should return 200').toBe(200);

        const body = await response.json() as Cart;

        expect(body.id, 'Returned cart ID should match requested ID').toBe(CART_ID);
    });

    test('GET - Carts by date range @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE);
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Date range request should return 200').toBe(200);

        const body = await response.json() as Cart[];
        const start = new Date(START_DATE).getTime();
        const end = new Date(END_DATE).getTime();

        expect(Array.isArray(body), 'Date range response should be an array').toBeTruthy();
        body.forEach((cart) => {
            const cartDate = new Date(cart.date).getTime();
            expect(cartDate >= start && cartDate <= end, 'Cart date should fall within requested range').toBeTruthy();
        });
    });

    test('GET - User carts @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get user carts should return 200').toBe(200);

        const body = await response.json() as Cart[];

        expect(Array.isArray(body), 'User carts response should be an array').toBeTruthy();
        expect(body.length, 'User carts response should not be empty').toBeGreaterThan(0);
        body.forEach((cart) => {
            expect(cart.userId, 'Every cart should belong to requested user').toBe(USER_ID);
        });
    });

    test('GET - Carts with limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Limited carts request should return 200').toBe(200);

        const body = await response.json() as Cart[];

        expect(Array.isArray(body), 'Limited carts response should be an array').toBeTruthy();
        expect(body.length, 'Limited carts count should match requested limit').toBe(LIMIT);
    });

    test('GET - Carts sorted ascending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Ascending carts request should return 200').toBe(200);

        const body = await response.json() as Cart[];
        const ids = body.map((cart) => cart.id);

        expect(ids, 'Cart IDs should be sorted ascending').toEqual([...ids].sort((a, b) => a - b));
    });

    test('GET - Carts sorted descending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Descending carts request should return 200').toBe(200);

        const body = await response.json() as Cart[];
        const ids = body.map((cart) => cart.id);

        expect(ids, 'Cart IDs should be sorted descending').toEqual([...ids].sort((a, b) => b - a));
    });

    test('POST - Create cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });

        expect(response.status(), 'Create cart should return 201').toBe(201);

        const body = await response.json() as Cart;

        expect(body.id, 'Created cart should have an ID').toBeTruthy();
        expect(body.userId, 'Created cart user ID should match').toBe(payload.userId);
        expect(body.products, 'Created cart products should match').toEqual(payload.products);
    });

    test('PUT - Update cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });

        expect(response.status(), 'Update cart should return 200').toBe(200);

        const body = await response.json() as Cart;

        expect(body.id, 'Updated cart ID should match requested ID').toBe(CART_ID);
        expect(body.userId, 'Updated cart user ID should match').toBe(payload.userId);
        expect(body.products, 'Updated cart products should match').toEqual(payload.products);
    });

    test('DELETE - Delete cart @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));
        const response = await request.delete(`${BASE_URL}${route}`);

        expect(response.status(), 'Delete cart should return 200').toBe(200);

        const body = await response.json() as Cart;

        expect(body.id, 'Deleted cart ID should match requested ID').toBe(CART_ID);
    });
});
