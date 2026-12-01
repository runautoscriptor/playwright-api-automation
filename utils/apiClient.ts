import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(protected readonly request: APIRequestContext) {}

  protected get(url: string): Promise<APIResponse> {
    return this.request.get(url);
  }

  protected post<TPayload>(url: string, payload: TPayload): Promise<APIResponse> {
    return this.request.post(url, {
      data: payload,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  protected put<TPayload>(url: string, payload: TPayload): Promise<APIResponse> {
    return this.request.put(url, {
      data: payload,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  protected patch<TPayload>(url: string, payload: TPayload): Promise<APIResponse> {
    return this.request.patch(url, {
      data: payload,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  protected delete(url: string): Promise<APIResponse> {
    return this.request.delete(url);
  }
}
