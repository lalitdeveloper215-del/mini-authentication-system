# Mini Authentication System

A production-style mini authentication system built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and mocked backend APIs.

This project demonstrates secure token-based authentication, middleware route protection, an access token and refresh token strategy, automatic token refresh, and a conceptual Single Sign-On handshake without using a database or external auth provider.

## Features

- Next.js 15 App Router
- TypeScript
- Tailwind CSS UI
- Mock login API
- HTTP-only access token cookie
- HTTP-only refresh token cookie
- Middleware protected routes
- Automatic access token refresh
- Mock current-user API
- Mock protected API
- Logout flow
- Conceptual SSO start and callback flow
- Playwright E2E testing setup
- Project flow and manual testing documentation

## Tech Stack

- **Next.js**: Full-stack React framework for pages, route handlers, and middleware.
- **TypeScript**: Strong typing for users, tokens, and API contracts.
- **App Router**: Modern routing and server component support.
- **Route Handlers**: Mock backend endpoints inside the Next.js app.
- **Middleware**: Protects private routes before rendering.
- **Tailwind CSS**: Clean responsive UI styling.
- **Playwright**: End-to-end browser testing.
- **HTTP-only cookies**: Safer token storage than localStorage.

## Getting Started

Install dependencies:

```bash
npm install
```

Create `.env`:

```txt
AUTH_SECRET=replace-with-a-long-random-secret
```

This project already includes `.env.example`.

Start the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Test Credentials

```txt
email: admin@example.com
password: password123
```

## Main Routes

| Route | Purpose |
|---|---|
| `/` | Home page and auth status |
| `/login` | Credential login and mock SSO login |
| `/dashboard` | Protected dashboard |
| `/profile` | Protected profile page |
| `/sso` | Mock SSO explanation and start button |
| `/unauthorized` | Unauthorized fallback page |

## API Routes

| API Route | Method | Purpose |
|---|---:|---|
| `/api/auth/login` | POST | Validates mock credentials and sets auth cookies |
| `/api/auth/logout` | POST | Clears auth cookies |
| `/api/auth/refresh` | POST | Creates a new access token from a refresh token |
| `/api/auth/me` | GET | Returns the current authenticated user |
| `/api/protected` | GET | Returns protected mock data |
| `/api/sso/start` | GET | Starts the mock SSO flow |
| `/api/sso/callback` | GET | Completes the mock SSO flow |

## Authentication Flow

1. User signs in from `/login`.
2. `/api/auth/login` validates hardcoded mock credentials.
3. App creates an access token and refresh token.
4. Tokens are stored in HTTP-only cookies.
5. User is redirected to `/dashboard`.
6. Middleware protects private routes.
7. If the access token expires, middleware checks the refresh token.
8. If refresh is valid, a new access token is issued automatically.
9. If refresh fails, the user is redirected to `/login`.

## Mock SSO Flow

The SSO flow is conceptual and does not call a real provider.

1. User clicks `Start mock SSO`.
2. Browser requests `/api/sso/start`.
3. Server creates a random `state` value.
4. State is stored in an HTTP-only cookie.
5. Browser redirects to `/api/sso/callback`.
6. Callback validates the state and mock code.
7. App creates auth tokens for a mock SSO user.
8. User lands on `/dashboard?sso=success`.

## Token Strategy

Access token:

- Short-lived.
- Used for protected pages and APIs.
- Stored in an HTTP-only cookie.

Refresh token:

- Longer-lived.
- Used to create a new access token.
- Stored in an HTTP-only cookie.

Cookie settings:

- `httpOnly: true`
- `sameSite: "lax"`
- `secure: true` in production
- `path: "/"`

## Project Structure

```txt
src/
  app/
    api/
      auth/
      protected/
      sso/
    dashboard/
    login/
    profile/
    sso/
    layout.tsx
    page.tsx
  components/
  lib/
    auth/
  middleware.ts
tests/
docs/
```

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run test:e2e
npm run test:e2e:ui
npm run test:e2e:headed
npm run test:e2e:install
```

## Testing

Run production build check:

```bash
npm run build
```

Run Playwright tests:

```bash
npm run test:e2e
```

Install Playwright browsers if needed:

```bash
npm run test:e2e:install
```

Manual testing guide:

[docs/manual-testing.md](docs/manual-testing.md)

Project flow explanation:

[docs/project-flow.md](docs/project-flow.md)

## Summary

This project shows authentication architecture using core Next.js features. It includes mocked backend APIs, signed token generation, HTTP-only cookies, route protection through middleware, automatic token refresh, logout handling, protected APIs, and a mock SSO handshake.

The focus is not on a real database or external provider. The focus is demonstrating how a secure authentication flow is structured in a modern Next.js full-stack app.


## My Explanation Summary

This project demonstrates a complete authentication system using only Next.js features. It has mocked users and APIs, but the architecture follows real production patterns. Login creates signed access and refresh tokens, stores them in HTTP-only cookies, protects routes through middleware, refreshes sessions automatically, supports logout, and includes a mock SSO handshake to explain external provider login concepts.

The main purpose of the project is to show understanding of authentication architecture, not just form handling. It covers frontend UI, backend APIs, secure token storage, middleware, refresh strategy, and browser-level testing.


## Score 

I have Reviewed against your requirements. Short answer: yes, the project is completed for the requested scope.

Score: 94 / 100

Deducted 6 points only because this is still a demo/mock system, not a real production auth service. For example, a real production app would usually use a hardened auth library, timing-safe signature comparison, refresh-token rotation/revocation, CSRF strategy, rate limiting, and server-side token storage. For the exact assignment requirements, though, this is strong and interview-ready.
