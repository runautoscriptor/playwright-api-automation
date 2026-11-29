import { expect, test } from '@playwright/test';
import type { APIRequestContext, APIResponse } from '@playwright/test';
import { ApiClient } from '../../utils/apiClient';

class ExposedApiClient extends ApiClient {
  send<TPayload>(url: string, payload: TPayload): Promise<APIResponse> {
    return this.post(url, payload);
  }
}

test('shared API client sends JSON payloads and returns the original response', async () => {
  let capturedUrl = '';
  let capturedData: unknown;
  let capturedHeaders: Record<string, string> = {};
  const apiResponse = {} as APIResponse;

  const request = {
    post: async (
      url: string,
      options: { data: unknown; headers: Record<string, string> },
    ): Promise<APIResponse> => {
      capturedUrl = url;
      capturedData = options.data;
      capturedHeaders = options.headers;
      return apiResponse;
    },
  } as unknown as APIRequestContext;

  const client = new ExposedApiClient(request);
  const payload = { name: 'API client test' };

  await expect(client.send('/users/add', payload)).resolves.toBe(apiResponse);
  expect(capturedUrl).toBe('/users/add');
  expect(capturedData).toEqual(payload);
  expect(capturedHeaders).toEqual({ 'Content-Type': 'application/json' });
});
