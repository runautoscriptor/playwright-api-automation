# Playwright API Automation Framework

A Playwright API automation framework for testing DummyJSON authentication and user endpoints.

## Project Structure

- `tests/auth/login.spec.ts` - login API scenarios
- `tests/users/create-user.spec.ts` - simulated user creation contract tests
- `tests/users/user-crud.spec.ts` - user read, full update, partial update and delete scenarios
- `tests/utils/apiClient.spec.ts` - shared API client request behavior tests
- `api/auth.api.ts` - reusable authentication API wrapper
- `api/users.api.ts` - reusable user API wrapper
- `utils/apiClient.ts` - shared GET, POST, PUT, PATCH and DELETE request methods
- `utils/responseValidator.ts` - reusable response validation helpers
- `config/environment.ts` - environment configuration
- `playwright.config.ts` - Playwright configuration and HTML reporting

## API Client Design

API wrappers extend the shared `ApiClient`. It centralizes common HTTP methods while returning Playwright's original `APIResponse`, allowing tests to validate status codes, headers, timing and response bodies.

## Installation

1. Install Node.js 20+
2. Install dependencies with `npm ci`.

## Configuration

| Variable | Default | Description |
| --- | --- | --- |
| `BASE_URL` | `https://dummyjson.com` | Absolute HTTP or HTTPS API URL |
| `API_TIMEOUT` | `30000` | Positive test timeout in milliseconds |

Example (PowerShell):

```powershell
$env:BASE_URL = "https://dummyjson.com"
$env:API_TIMEOUT = "45000"
npm test
```

Example (macOS/Linux):

```bash
BASE_URL=https://dummyjson.com API_TIMEOUT=45000 npm test
```

Invalid or unsupported base URLs and non-positive timeout values fail configuration with a clear error.

## Run Tests

```bash
npm test                 # all tests
npm run test:auth        # authentication tests
npm run test:users       # create-user tests
npm run test:users:crud  # GET, PUT, PATCH and DELETE tests
npm run typecheck        # TypeScript validation
npm run report           # open HTML report
```

## User API Coverage

The user suite covers:

- `POST /users/add` - simulated user creation
- `GET /users/{id}` - retrieve a user and handle an unknown ID
- `PUT /users/{id}` - full update response contract
- `PATCH /users/{id}` - partial update response contract
- `DELETE /users/{id}` - deletion response metadata

**Important:** DummyJSON simulates write operations. Created, updated and deleted records are not persisted as real database changes. These tests validate endpoint response contracts and returned fields, not durable CRUD behavior.

See the [DummyJSON Users documentation](https://dummyjson.com/docs/users) for endpoint behavior.
