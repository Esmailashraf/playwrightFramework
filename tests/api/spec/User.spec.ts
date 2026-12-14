
import { test, expect } from '@playwright/test';
import { getUsers } from '../endpoint/getUsers';

test.describe('API Tests', () => {

    test('TC_API_001 - Get Users API Test', async ({ request }) => {

        const response = await getUsers(request);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.users.length).toBeGreaterThan(0);

        expect(body.users[0]).toHaveProperty('id');
        expect(body.users[0]).toHaveProperty('email');

    });

});
