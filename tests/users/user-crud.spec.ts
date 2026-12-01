import { test, expect } from '@playwright/test';
import { UsersApi } from '../../api/users.api';
import { ResponseValidator } from '../../utils/responseValidator';

const EXISTING_USER_ID = 1;

test.describe('Users API - Read, update and delete', () => {
  test('retrieves an existing user by ID', async ({ request }) => {
    const usersApi = new UsersApi(request);
    const response = await usersApi.getUser(EXISTING_USER_ID);

    await ResponseValidator.assertStatusAndContentType(response, 200);
    await ResponseValidator.assertJsonStructure(response, [
      'id',
      'firstName',
      'lastName',
      'age',
      'email',
    ]);

    const body = await response.json();
    expect(body.id).toBe(EXISTING_USER_ID);
    expect(body.firstName).toEqual(expect.any(String));
    expect(body.lastName).toEqual(expect.any(String));
    expect(body.age).toEqual(expect.any(Number));
  });

  test('returns a not-found response for an unknown user ID', async ({ request }) => {
    const usersApi = new UsersApi(request);
    const response = await usersApi.getUser(999999);

    await ResponseValidator.assertStatusAndContentType(response, 404);
    const body = await response.json();
    expect(body.message).toBeTruthy();
  });

  test('replaces user fields with PUT', async ({ request }) => {
    const usersApi = new UsersApi(request);
    const payload = {
      firstName: 'Taylor',
      lastName: 'Updated',
      age: 29,
    };
    const response = await usersApi.updateUser(EXISTING_USER_ID, payload);

    await ResponseValidator.assertStatusAndContentType(response, 200);
    await ResponseValidator.assertJsonStructure(response, [
      'id',
      'firstName',
      'lastName',
      'age',
    ]);

    const body = await response.json();
    expect(body.id).toBe(EXISTING_USER_ID);
    expect(body.firstName).toBe(payload.firstName);
    expect(body.lastName).toBe(payload.lastName);
    expect(body.age).toBe(payload.age);
  });

  test('updates only supplied fields with PATCH', async ({ request }) => {
    const usersApi = new UsersApi(request);
    const payload = { age: 35 };
    const response = await usersApi.patchUser(EXISTING_USER_ID, payload);

    await ResponseValidator.assertStatusAndContentType(response, 200);
    await ResponseValidator.assertJsonStructure(response, ['id', 'age']);

    const body = await response.json();
    expect(body.id).toBe(EXISTING_USER_ID);
    expect(body.age).toBe(payload.age);
  });

  test('returns deletion metadata with DELETE', async ({ request }) => {
    const usersApi = new UsersApi(request);
    const response = await usersApi.deleteUser(EXISTING_USER_ID);

    await ResponseValidator.assertStatusAndContentType(response, 200);
    await ResponseValidator.assertJsonStructure(response, [
      'id',
      'isDeleted',
      'deletedOn',
    ]);

    const body = await response.json();
    expect(body.id).toBe(EXISTING_USER_ID);
    expect(body.isDeleted).toBe(true);
    expect(body.deletedOn).toEqual(expect.any(String));
    expect(Number.isNaN(Date.parse(body.deletedOn))).toBe(false);
  });
});
