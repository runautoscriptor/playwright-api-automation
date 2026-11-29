import type { APIResponse } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';

export interface CreateUserPayload {
  firstName: string;
  lastName: string;
  age: number;
  email?: string;
  phone?: string;
}

export class UsersApi extends ApiClient {
  createUser(payload: CreateUserPayload): Promise<APIResponse> {
    return this.post('/users/add', payload);
  }
}
