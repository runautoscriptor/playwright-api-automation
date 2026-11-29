import type { APIResponse } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';

export interface LoginPayload {
  username: string;
  password: string;
}

export class AuthApi extends ApiClient {
  login(payload: LoginPayload): Promise<APIResponse> {
    return this.post('/auth/login', payload);
  }
}
