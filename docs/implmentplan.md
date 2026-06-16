# Mini Authentication System Implementation Plan

## Reviewed Requirements

Build a production-quality mini authentication system using Next.js App Router and TypeScript. The application should demonstrate secure token-based authentication, middleware route protection, access and refresh token handling, automatic token refresh, a conceptual SSO handshake, mocked backend APIs with Route Handlers, and a clean UI for testing the complete flow.

The project will use:

- Next.js 15+
- TypeScript
- App Router
- Next.js Middleware
- Route Handlers as mock backend APIs
- Server Components where appropriate
- Client Components where interactivity is required
- Tailwind CSS
- Playwright for end-to-end authentication testing
- No database
- No external authentication providers
- Mocked or hardcoded API data only

## High-Level Architecture

The app will be organized around three layers:

- UI routes for login, dashboard, profile, SSO testing, and auth flow visibility.
- Mock API route handlers for login, logout, refresh, current user, protected data, and SSO callback simulation.
- Shared auth utilities for token creation, token verification, cookie handling, route protection decisions, and typed mock user/session data.

Authentication state will be stored in secure HTTP-only cookies:

- `access_token`: short-lived token used for protected requests.
- `refresh_token`: longer-lived token used to mint a new access token.

Because this is a mock app with no database, token payloads and users will be hardcoded. The implementation should still model production concepts clearly.

## Proposed Folder Structure

```txt
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    login/
      page.tsx
      LoginForm.tsx
    dashboard/
      page.tsx
    profile/
      page.tsx
    sso/
      page.tsx
    unauthorized/
      page.tsx
    api/
      auth/
        login/
          route.ts
        logout/
          route.ts
        refresh/
          route.ts
        me/
          route.ts
      protected/
        route.ts
      sso/
        start/
          route.ts
        callback/
          route.ts
  components/
    AppShell.tsx
    AuthStatus.tsx
    LogoutButton.tsx
    TokenDebugPanel.tsx
  lib/
    auth/
      cookies.ts
      mock-users.ts
      session.ts
      tokens.ts
      types.ts
    api-response.ts
  middleware.ts
tests/
  auth.spec.ts
playwright.config.ts
```

If the project is generated without a `src` directory, use the same structure under the root-level `app/`, `components/`, and `lib/` folders.

## Authentication Flow

### 1. Login

Route: `POST /api/auth/login`

Behavior:

- Accept email and password.
- Validate against hardcoded mock users.
- Create short-lived access token.
- Create longer-lived refresh token.
- Set both tokens as HTTP-only cookies.
- Return safe user data as JSON.

Mock credential example:

```txt
email: admin@example.com
password: password123
```

### 2. Route Protection

File: `middleware.ts`

Protected routes:

- `/dashboard`
- `/profile`
- `/api/protected`

Behavior:

- Read `access_token` from cookies.
- If valid, allow the request.
- If missing or expired, attempt refresh using `refresh_token`.
- If refresh succeeds, set a new access token and continue.
- If refresh fails, redirect page requests to `/login`.
- For protected API requests, return `401`.

### 3. Automatic Refresh

Route: `POST /api/auth/refresh`

Behavior:

- Read `refresh_token` from cookies.
- Validate refresh token.
- Create and set a new access token.
- Return success response with minimal session metadata.

The middleware should also use the same refresh logic conceptually so that protected pages remain accessible when only the access token has expired.

### 4. Current User

Route: `GET /api/auth/me`

Behavior:

- Validate the access token.
- Return the current authenticated user.
- Return `401` when unauthenticated.

### 5. Logout

Route: `POST /api/auth/logout`

Behavior:

- Clear `access_token`.
- Clear `refresh_token`.
- Return success response.

### 6. Conceptual SSO Handshake

Routes:

- `GET /api/sso/start`
- `GET /api/sso/callback`

Mock flow:

- User clicks "Continue with Mock SSO".
- `/api/sso/start` creates a mock `state` value and redirects to `/api/sso/callback`.
- `/api/sso/callback` validates the mock state, selects a hardcoded SSO user, creates app tokens, sets auth cookies, and redirects to `/dashboard`.

This models the shape of OAuth/OIDC SSO without using an external provider.

## UI Plan

### Home Page

Route: `/`

Purpose:

- Present the app as an authentication flow tester.
- Show whether the user is currently authenticated.
- Provide navigation to login, dashboard, profile, and SSO flow.

### Login Page

Route: `/login`

Features:

- Email and password form.
- Loading state.
- Error state.
- Link or button for mock SSO login.
- Redirect to `/dashboard` after successful login.

### Dashboard Page

Route: `/dashboard`

Features:

- Protected page.
- Server-side user/session display.
- Button to call `/api/protected`.
- Token lifecycle debug panel.
- Logout action.

### Profile Page

Route: `/profile`

Features:

- Protected page.
- Displays hardcoded user profile fields from the token/session.

### SSO Page

Route: `/sso`

Features:

- Explain the mock SSO handshake in simple UI terms.
- Start SSO flow.
- Show expected redirect path.

## Security Modeling

Even though the backend is mocked, the app should model production security patterns:

- Use HTTP-only cookies for tokens.
- Use `secure` cookies in production.
- Use `sameSite: "lax"`.
- Keep token helpers centralized.
- Avoid exposing raw tokens in normal UI.
- Keep debug token metadata conceptual, such as token presence and expiry, not full token values.
- Validate tokens before trusting user claims.
- Return safe user data only.

## Token Strategy

Access token:

- Short lifetime, for example 60 seconds.
- Used to authorize protected pages and APIs.

Refresh token:

- Longer lifetime, for example 7 days.
- Used only to issue new access tokens.

Token implementation options:

- Preferred simple implementation: signed JWT-like token using Web Crypto or `jose`.
- If avoiding extra dependencies, use a compact mock token format signed with HMAC through the built-in Web Crypto API.

Recommended environment variable:

```txt
AUTH_SECRET=replace-with-a-long-random-development-secret
```

## Testing Plan

Use Playwright as the primary testing tool because this project's most important behavior depends on full browser flows: redirects, middleware decisions, HTTP-only cookies, route protection, logout, and SSO navigation.

Recommended scripts:

```json
{
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui",
  "test:e2e:headed": "playwright test --headed"
}
```

Recommended setup:

- Add `@playwright/test` as a development dependency.
- Add `playwright.config.ts`.
- Configure Playwright to start the Next.js app with `npm run dev`.
- Use `http://localhost:3000` as the default base URL.
- Keep tests in `tests/auth.spec.ts`.

Playwright should cover:

- Unauthenticated redirect from `/dashboard` to `/login`.
- Invalid login error state.
- Successful credential login and redirect to `/dashboard`.
- Protected `/api/protected` access after login.
- Logout clears the session and blocks protected routes again.
- Mock SSO flow starts, completes callback, and lands on `/dashboard`.
- Refresh behavior works when the access token expires but the refresh token is valid.

Example `playwright.config.ts` direction:

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry"
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ]
});
```

## Implementation Steps

1. Initialize or verify a Next.js 15 TypeScript project with Tailwind CSS.
2. Create shared auth types and mock users.
3. Implement token signing and verification utilities.
4. Implement cookie read, write, and clear helpers.
5. Implement login, logout, refresh, and current-user route handlers.
6. Implement protected mock API route.
7. Implement middleware route protection and refresh fallback.
8. Implement conceptual SSO start and callback route handlers.
9. Build login, dashboard, profile, SSO, unauthorized, and home pages.
10. Add reusable UI components for shell, auth status, logout, and token/session debug display.
11. Add Playwright configuration and authentication E2E tests.
12. Verify login, logout, protected route redirects, refresh behavior, protected API behavior, and SSO flow.
13. Polish responsive Tailwind UI and error states.

## Verification Checklist

- Unauthenticated users visiting `/dashboard` are redirected to `/login`.
- Unauthenticated users visiting `/profile` are redirected to `/login`.
- Invalid login shows an error.
- Valid login sets auth cookies and redirects to `/dashboard`.
- `/api/auth/me` returns the current user after login.
- `/api/protected` returns protected data after login.
- Logout clears cookies and blocks protected routes again.
- Expired access token can be refreshed with a valid refresh token.
- Expired or invalid refresh token forces login.
- Mock SSO flow redirects through callback and lands on `/dashboard`.
- Playwright E2E tests pass with `npm run test:e2e`.
- UI works on desktop and mobile.

## Suggested Acceptance Criteria

- The app runs locally with `npm run dev`.
- The implementation uses App Router only.
- All mock backend behavior is implemented using Route Handlers.
- Middleware protects both page and API routes.
- Auth cookies are HTTP-only.
- Refresh token flow is automatic and demonstrable.
- SSO flow is clearly represented without external services.
- Playwright tests cover the main authentication routes and flows.
- Code is typed, organized, and easy to extend.
