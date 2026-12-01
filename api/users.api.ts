import type { APIResponse } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';

export interface CreateUserPayload {
  firstName: string;
  lastName: string;
  age: number;
  email?: string;
  phone?: string;
}

export type UpdateUserPayload = Partial<CreateUserPayload>;

export class UsersApi extends ApiClient {
  createUser(payload: CreateUserPayload): Promise<APIResponse> {
    return this.post('/users/add', payload);
  }

  getUser(userId: number): Promise<APIResponse> {
    return this.get(`/users/${userId}`);
  }

  updateUser(userId: number, payload: CreateUserPayload): Promise<APIResponse> {
    return this.put(`/users/${userId}`, payload);
  }

  patchUser(userId: number, payload: UpdateUserPayload): Promise<APIResponse> {
    return this.patch(`/users/${userId}`, payload);
  }

  deleteUser(userId: number): Promise<APIResponse> {
    return this.delete(`/users/${userId}`);
  }
}
