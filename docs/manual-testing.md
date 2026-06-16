# Manual Testing Guide

## Purpose

Use this guide to manually test the mini authentication system flow from the browser. It covers credential login, protected routes, token refresh, logout, mock SSO, and protected API behavior.

## Start The Project

Install dependencies if needed:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Test Credentials

Use this account for normal login:

```txt
email: admin@example.com
password: password123
```

You can also test invalid login by entering any wrong password.

## 1. Home Page Test

Open:

```txt
http://localhost:3000
```

Expected result:

- Home page loads successfully.
- Session status shows `Guest` when not logged in.
- Navigation links are visible.
- Login button is visible.

## 2. Protected Route Redirect Test

Make sure you are logged out, then open:

```txt
http://localhost:3000/dashboard
```

Expected result:

- App redirects to `/login?next=%2Fdashboard`.
- Login page is displayed.

Now open:

```txt
http://localhost:3000/profile
```

Expected result:

- App redirects to `/login?next=%2Fprofile`.

## 3. Invalid Login Test

Open:

```txt
http://localhost:3000/login
```

Enter:

```txt
email: admin@example.com
password: wrong-password
```

Click `Sign in`.

Expected result:

- Error message appears: `Invalid email or password`.
- User stays on the login page.
- Protected pages are still blocked.

## 4. Valid Login Test

Open:

```txt
http://localhost:3000/login
```

Enter:

```txt
email: admin@example.com
password: password123
```

Click `Sign in`.

Expected result:

- User redirects to `/dashboard`.
- Dashboard heading is visible.
- User name shows `Lalit Admin`.
- Role shows `admin`.
- Provider shows `credentials`.
- Navigation shows `Logout`.

## 5. Dashboard Auth API Tester

After login, stay on:

```txt
http://localhost:3000/dashboard
```

Click `Current user`.

Expected result:

- API result status is `200`.
- Response includes the logged-in user.

Click `Protected API`.

Expected result:

- API result status is `200`.
- Response contains protected data for `Lalit Admin`.

Click `Refresh token`.

Expected result:

- API result status is `200`.
- Response includes new session expiry timestamps.

## 6. Profile Page Test

After login, open:

```txt
http://localhost:3000/profile
```

Expected result:

- Profile page loads.
- User ID, email, name, and auth provider are displayed.
- User is not redirected to login.

## 7. Logout Test

After login, click `Logout`.

Expected result:

- User redirects to `/login`.
- Auth cookies are cleared.
- Opening `/dashboard` redirects back to login.
- Opening `/profile` redirects back to login.

## 8. Mock SSO Test

Make sure you are logged out, then open:

```txt
http://localhost:3000/sso
```

Click `Start mock SSO`.

Expected result:

- Browser goes through `/api/sso/start`.
- Browser redirects through `/api/sso/callback`.
- Final page is `/dashboard?sso=success`.
- Dashboard shows user `Mock SSO User`.
- Provider shows `mock-sso`.

## 9. Login Page SSO Button Test

Make sure you are logged out, then open:

```txt
http://localhost:3000/login
```

Click `Continue with Mock SSO`.

Expected result:

- User lands on `/dashboard?sso=success`.
- Dashboard shows `Mock SSO User`.

## 10. Protected API Without Login

Make sure you are logged out.

Open this API directly in the browser:

```txt
http://localhost:3000/api/protected
```

Expected result:

- API returns status `401`.
- Response contains `Authentication required`.

## 11. Current User API Without Login

Make sure you are logged out.

Open:

```txt
http://localhost:3000/api/auth/me
```

Expected result:

- API returns status `401`.
- Response contains `Authentication required`.

## 12. Cookie Verification

After successful login, open browser developer tools.

Go to:

```txt
Application > Cookies > http://localhost:3000
```

Expected cookies:

- `access_token`
- `refresh_token`

Expected cookie behavior:

- Cookies are HTTP-only.
- Cookies are same-site `Lax`.
- Cookies disappear after logout.

Note: Because cookies are HTTP-only, you should not be able to read them from client-side JavaScript.

## 13. Refresh Flow Manual Check

The access token is intentionally short-lived.

Steps:

1. Login with valid credentials.
2. Stay on the dashboard for more than 60 seconds.
3. Refresh the browser page.
4. Click `Current user` or `Protected API`.

Expected result:

- User remains authenticated if the refresh token is still valid.
- App renews the access token automatically.
- Protected pages and APIs continue working.

## 14. Browser Extension Hydration Warning Note

If you see a hydration warning mentioning this attribute:

```txt
cz-shortcut-listen="true"
```

It is usually caused by a browser extension injecting an attribute into the page before React hydrates. The app includes root-level hydration warning suppression for this known extension-related mismatch.

To confirm, test in an incognito window or disable browser extensions.

## 15. Playwright E2E Test Command

Manual testing can be supported by Playwright tests.

Run:

```bash
npm run test:e2e
```

If browsers are not installed, run:

```bash
npm run test:e2e:install
```

## Final Manual QA Checklist

- Home page loads.
- Guest session status shows before login.
- `/dashboard` redirects to login when logged out.
- `/profile` redirects to login when logged out.
- Invalid login shows error.
- Valid login redirects to dashboard.
- Dashboard shows correct credential user.
- Protected API returns data after login.
- Current user API returns user after login.
- Refresh endpoint returns success after login.
- Profile page works after login.
- Logout clears session.
- Protected routes are blocked after logout.
- Mock SSO lands on dashboard.
- Mock SSO user is displayed correctly.
- Auth cookies exist after login and are removed after logout.
