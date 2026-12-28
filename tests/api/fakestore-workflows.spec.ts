import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface Product {
    id: number;
    title: string;
    price: number;
}

interface User {
    id?: number;
    email: string;
    username: string;
}

interface Cart {
    id: number;
    userId: number;
    products: Array<{
        productId: number;
        quantity: number;
    }>;
}

test.describe.serial('FakeStore CRUD Workflow API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);

    test('POST -> PUT -> DELETE product workflow @master @regression @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateProductPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createPayload });

        expect(createResponse.status(), 'Create product should return 201').toBe(201);

        const created = await createResponse.json() as Product;

        expect(created.id, 'Created product should have an ID').toBeTruthy();

        const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
        const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });

        expect(updateResponse.status(), 'Update product should return 200').toBe(200);

        const updated = await updateResponse.json() as Product;

        expect(updated.id, 'Updated product ID should match created ID').toBe(created.id);
        expect(updated.title, 'Updated product title should match').toBe(updatePayload.title);

        const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Delete product should return 200').toBe(200);
    });

    test('POST -> PUT -> DELETE user workflow @master @regression @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createPayload });

        expect(createResponse.status(), 'Create user should return 201').toBe(201);

        const created = await createResponse.json() as User;

        expect(created.id, 'Created user should have an ID').toBeTruthy();

        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        const updateRoute = Routes.UPDATE_USER.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });

        expect(updateResponse.status(), 'Update user should return 200').toBe(200);

        const updated = await updateResponse.json() as User;

        expect(updated.username, 'Updated username should match').toBe(updatePayload.username);

        const deleteRoute = Routes.DELETE_USER.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Delete user should return 200').toBe(200);
    });

    test('POST -> PUT -> DELETE cart workflow @master @regression @api', async ({ request }) => {
        const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createPayload });

        expect(createResponse.status(), 'Create cart should return 201').toBe(201);

        const created = await createResponse.json() as Cart;

        expect(created.id, 'Created cart should have an ID').toBeTruthy();
        expect(created.userId, 'Created cart user ID should match').toBe(createPayload.userId);
        expect(created.products, 'Created cart products should match').toEqual(createPayload.products);

        const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        const updateRoute = Routes.UPDATE_CART.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatePayload });

        expect(updateResponse.status(), 'Update cart should return 200').toBe(200);

        const updated = await updateResponse.json() as Cart;

        expect(updated.id, 'Updated cart ID should match created ID').toBe(created.id);
        expect(updated.products, 'Updated cart products should match').toEqual(updatePayload.products);

        const deleteRoute = Routes.DELETE_CART.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);

        expect(deleteResponse.status(), 'Delete cart should return 200').toBe(200);
    });
});
