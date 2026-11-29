import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(protected readonly request: APIRequestContext) {}

  protected post<TPayload>(url: string, payload: TPayload): Promise<APIResponse> {
    return this.request.post(url, {
      data: payload,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}
