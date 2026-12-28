import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config({ override: true });

test.describe('FakeStore Authentication API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USERNAME = process.env.USERNAME || 'mor_2314';
    const PASSWORD = process.env.PASSWORD || '83r5^_';

    test('POST - Successful login @master @sanity @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: { username: USERNAME, password: PASSWORD },
        });

        expect(response.status(), 'Successful login should return 201').toBe(201);

        const body = await response.json() as { token?: unknown };

        expect(typeof body.token, 'Authentication token should be a string').toBe('string');
        expect((body.token as string).length, 'Authentication token should not be empty').toBeGreaterThan(0);
    });

    test('POST - Invalid login @master @sanity @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: RandomDataUtil.generateInvalidLoginPayload(),
        });

        expect(response.status(), 'Invalid login should return 401').toBe(401);

        const body = await response.text();

        expect(body, 'Invalid login should return the expected error').toBe('username or password is incorrect');
    });
});
