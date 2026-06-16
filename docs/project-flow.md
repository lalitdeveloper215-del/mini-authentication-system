# Mini Authentication System Project Flow

## Project Overview

This project is a production-style mini authentication system built with Next.js App Router and TypeScript. It demonstrates how authentication works in modern web apps using access tokens, refresh tokens, middleware route protection, mock backend APIs, and a conceptual Single Sign-On flow.

The project does not use a database or external authentication provider. All backend behavior is mocked with Next.js Route Handlers so the auth architecture is easy to understand and explain in an interview.

## Tech Stack Used

- Next.js 15: Used as the full-stack framework for pages, layouts, middleware, and backend route handlers.
- TypeScript: Used for safer code, typed users, typed token payloads, and clearer API contracts.
- App Router: Used for modern Next.js routing with server components and route handlers.
- Next.js Middleware: Used to protect routes before the request reaches the page or API handler.
- Route Handlers: Used to create mock backend APIs inside the Next.js app.
- Tailwind CSS: Used to build a clean responsive UI quickly without custom CSS complexity.
- Playwright: Used for end-to-end testing of real browser auth flows.
- HTTP-only cookies: Used to store tokens in a safer way than localStorage.
- Web Crypto HMAC signing: Used to sign and verify mock JWT-like tokens without adding an auth library.

## Why These Technologies Were Used

Next.js is useful here because it supports both frontend and backend code in one project. The UI pages, protected routes, mock APIs, and middleware all live in the same app, which makes the authentication flow easier to demonstrate.

TypeScript helps prevent common mistakes in auth code. User objects, token payloads, token types, and API responses are typed, so the code is easier to maintain and explain.

Middleware is important because route protection should happen before rendering protected pages. In this project, `/dashboard`, `/profile`, and `/api/protected` are checked by middleware.

Route Handlers are used instead of a separate backend server. This keeps the project small while still showing realistic API endpoints like login, logout, refresh, current user, protected data, and SSO callback.

HTTP-only cookies are used because tokens should not be directly accessible from client-side JavaScript. This models a safer production pattern compared to storing tokens in localStorage.

Playwright is used instead of only unit tests because authentication depends on browser behavior: redirects, cookies, protected pages, API calls, logout, and SSO navigation. End-to-end tests verify the real user flow.

## Folder Structure

```txt
src/
  app/
    api/
      auth/
        login/route.ts
        logout/route.ts
        refresh/route.ts
        me/route.ts
      protected/route.ts
      sso/
        start/route.ts
        callback/route.ts
    dashboard/page.tsx
    login/page.tsx
    profile/page.tsx
    sso/page.tsx
    layout.tsx
    page.tsx
  components/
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
```

## Authentication Flow

### 1. Login Flow

The user visits `/login` and submits email and password.

The client sends a `POST` request to:

```txt
/api/auth/login
```

The login route checks the credentials against hardcoded mock users in `mock-users.ts`.

If credentials are valid:

- An access token is created.
- A refresh token is created.
- Both tokens are stored in HTTP-only cookies.
- Safe user data is returned.
- The user is redirected to `/dashboard`.

Test credential:

```txt
email: admin@example.com
password: password123
```

### 2. Access Token Flow

The access token is short-lived. It is used to prove that the user is authenticated when accessing protected pages or APIs.

Protected examples:

```txt
/dashboard
/profile
/api/protected
```

The token is signed using HMAC so the app can detect tampering.

### 3. Refresh Token Flow

The refresh token lives longer than the access token. When the access token is missing or expired, middleware checks the refresh token.

If the refresh token is valid:

- A new access token is generated.
- Cookies are updated.
- The user can continue without logging in again.

If the refresh token is invalid or expired:

- Page requests are redirected to `/login`.
- Protected API requests return `401`.

### 4. Middleware Route Protection

The middleware file checks protected routes before they load.

Middleware logic:

1. Check if the current path is protected.
2. Read the `access_token` cookie.
3. If the access token is valid, allow the request.
4. If the access token is invalid, check the `refresh_token`.
5. If refresh is valid, issue new tokens and allow the request.
6. If refresh fails, redirect to login or return `401`.

This shows a real-world pattern where authentication is handled at the request boundary.

### 5. Current User Flow

The route below returns the authenticated user:

```txt
/api/auth/me
```

It checks the token and returns safe user data only. It does not return passwords or raw token values.

### 6. Protected API Flow

The route below returns protected data:

```txt
/api/protected
```

It only works when the user has a valid session. This is used from the dashboard's auth tester panel.

### 7. Logout Flow

The logout button sends a `POST` request to:

```txt
/api/auth/logout
```

The route clears both auth cookies:

- `access_token`
- `refresh_token`

After logout, protected routes redirect back to `/login`.

## Mock SSO Flow

The mock SSO flow demonstrates the concept of an OAuth/OIDC handshake without using Google, GitHub, Auth0, or any external provider.

Flow:

1. User clicks "Start mock SSO".
2. Browser requests `/api/sso/start`.
3. Server creates a random `state` value.
4. The `state` is saved in an HTTP-only cookie.
5. Browser redirects to `/api/sso/callback` with a mock code and state.
6. Callback validates the state.
7. App creates access and refresh tokens for a mock SSO user.
8. User lands on `/dashboard?sso=success`.

This helps explain the purpose of `state` in SSO: it protects the callback flow from forged or unexpected responses.

## Token Storage Strategy

Tokens are stored in HTTP-only cookies, not localStorage.

Why:

- Client JavaScript cannot directly read HTTP-only cookies.
- This reduces risk if a script injection bug happens.
- Cookies are automatically sent with same-origin requests.
- It better represents a production authentication setup.

Cookie settings:

- `httpOnly: true`
- `sameSite: "lax"`
- `secure: true` in production
- `path: "/"`

## Security Concepts Demonstrated

- Access token and refresh token separation.
- Short-lived access tokens.
- Longer-lived refresh tokens.
- Signed token validation.
- Protected server-rendered pages.
- Protected API routes.
- HTTP-only cookie storage.
- Safe user object responses.
- Logout cookie clearing.
- SSO state validation.

## UI Pages

### Home Page

Shows the project purpose and current session status.

### Login Page

Allows credential login and mock SSO login.

### Dashboard Page

A protected page that shows user information and includes buttons to test auth APIs.

### Profile Page

A protected page that displays safe user profile information.

### SSO Page

Explains and starts the mock SSO flow.

## Testing Strategy

Playwright tests are stored in:

```txt
tests/auth.spec.ts
```

Covered flows:

- Unauthenticated dashboard redirect.
- Invalid login error.
- Successful credential login.
- Protected API access after login.
- Logout and route blocking.
- Mock SSO login.
- Refresh endpoint behavior.

Commands:

```bash
npm run test:e2e
npm run test:e2e:ui
npm run test:e2e:headed
```

## Environment Variables

The app uses:

```txt
AUTH_SECRET
```

This value is used to sign tokens. It should be long, random, and private.

The real local value is stored in `.env`, and `.env` is ignored by Git. The example file `.env.example` shows the required variable name.

## My Explanation Summary

This project demonstrates a complete authentication system using only Next.js features. It has mocked users and APIs, but the architecture follows real production patterns. Login creates signed access and refresh tokens, stores them in HTTP-only cookies, protects routes through middleware, refreshes sessions automatically, supports logout, and includes a mock SSO handshake to explain external provider login concepts.

The main purpose of the project is to show understanding of authentication architecture, not just form handling. It covers frontend UI, backend APIs, secure token storage, middleware, refresh strategy, and browser-level testing.


================

I have Reviewed against your requirements. Short answer: yes, the project is completed for the requested scope.

Score: 94 / 100

Deducted 6 points only because this is still a demo/mock system, not a real production auth service. For example, a real production app would usually use a hardened auth library, timing-safe signature comparison, refresh-token rotation/revocation, CSRF strategy, rate limiting, and server-side token storage. For the exact assignment requirements, though, this is strong and interview-ready.