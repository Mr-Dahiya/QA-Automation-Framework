import { test, expect } from '@playwright/test';
import { apiUser } from '../../utils/testData';

test.describe('API Tests', () => {

  test('GET Users', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
  });

  test('POST Create User', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/users', {
      data: apiUser
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(apiUser.name);
  });

  test('PUT Update User', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/users/1', {
      data: { name: "Updated Name" }
    });

    expect(response.status()).toBe(200);
  });

  test('DELETE User', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/users/1');

    expect(response.status()).toBe(200);
  });

});