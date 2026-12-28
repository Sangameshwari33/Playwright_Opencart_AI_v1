import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

interface User {
    id?: number;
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

function assertUserShape(user: User): void {
    expect(typeof user.id, 'User id should be a number').toBe('number');
    expect(typeof user.email, 'User email should be a string').toBe('string');
    expect(typeof user.username, 'Username should be a string').toBe('string');
    expect(typeof user.name?.firstname, 'First name should be a string').toBe('string');
    expect(typeof user.name?.lastname, 'Last name should be a string').toBe('string');
}

test.describe('FakeStore Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID ?? 1);
    const LIMIT = Number(process.env.LIMIT ?? 3);

    test('GET - All users @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

        expect(response.status(), 'Get all users should return 200').toBe(200);

        const body = await response.json() as User[];

        expect(Array.isArray(body), 'Users response should be an array').toBeTruthy();
        expect(body.length, 'Users response should not be empty').toBeGreaterThan(0);
        body.forEach(assertUserShape);
    });

    test('GET - User by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Get user by ID should return 200').toBe(200);

        const body = await response.json() as User;

        expect(body.id, 'Returned user ID should match requested ID').toBe(USER_ID);
        assertUserShape(body);
    });

    test('GET - Users with limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Limited users request should return 200').toBe(200);

        const body = await response.json() as User[];

        expect(Array.isArray(body), 'Limited users response should be an array').toBeTruthy();
        expect(body.length, 'Limited users count should match requested limit').toBe(LIMIT);
    });

    test('GET - Users sorted ascending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Ascending users request should return 200').toBe(200);

        const body = await response.json() as User[];
        const ids = body.map((user) => user.id).filter((id): id is number => id !== undefined);

        expect(ids.length, 'Every user should have an ID').toBe(body.length);
        expect(ids, 'User IDs should be sorted ascending').toEqual([...ids].sort((a, b) => a - b));
    });

    test('GET - Users sorted descending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);

        expect(response.status(), 'Descending users request should return 200').toBe(200);

        const body = await response.json() as User[];
        const ids = body.map((user) => user.id).filter((id): id is number => id !== undefined);

        expect(ids.length, 'Every user should have an ID').toBe(body.length);
        expect(ids, 'User IDs should be sorted descending').toEqual([...ids].sort((a, b) => b - a));
    });

    test('POST - Create user @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });

        expect(response.status(), 'Create user should return 201').toBe(201);

        const body = await response.json() as User;

        expect(body.id, 'Created user should have an ID').toBeTruthy();
    });

    test('PUT - Update user @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserUpdatePayload();
        const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });

        expect(response.status(), 'Update user should return 200').toBe(200);

        const body = await response.json() as User;

        expect(body.username, 'Updated username should match').toBe(payload.username);
        expect(body.email, 'Updated email should match').toBe(payload.email);
    });

    test('DELETE - Delete user @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));
        const response = await request.delete(`${BASE_URL}${route}`);

        expect(response.status(), 'Delete user should return 200').toBe(200);

        const body = await response.json() as User;

        expect(body.id, 'Deleted user ID should match requested ID').toBe(USER_ID);
    });
});
