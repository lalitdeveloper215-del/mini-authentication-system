import { expect, test } from "@playwright/test";

test("redirects unauthenticated users from dashboard to login", async ({ page }) => {
  await page.goto("/dashboard");

  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard/);
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
});

test("shows an error for invalid credentials", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("admin@example.com");
  await page.getByLabel("Password").fill("wrong-password");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByText("Invalid email or password")).toBeVisible();
});

test("signs in with credentials and reaches protected dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("admin@example.com");
  await page.getByLabel("Password").fill("password123");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByText("Lalit Admin")).toBeVisible();
});

test("allows protected API access after login", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard/);

  const response = await page.request.get("/api/protected");
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.ok).toBe(true);
  expect(body.data.message).toContain("Lalit Admin");
});

test("logs out and blocks protected routes again", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard/);

  await page.getByRole("button", { name: "Logout" }).first().click();
  await expect(page).toHaveURL(/\/login/);

  await page.goto("/profile");
  await expect(page).toHaveURL(/\/login\?next=%2Fprofile/);
});

test("completes the mock SSO flow", async ({ page }) => {
  await page.goto("/sso");
  await page.getByRole("link", { name: "Start mock SSO" }).click();

  await expect(page).toHaveURL(/\/dashboard\?sso=success/);
  await expect(page.getByText("Mock SSO User")).toBeVisible();
});

test("refresh endpoint renews the session while refresh token is valid", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/dashboard/);

  const response = await page.request.post("/api/auth/refresh");
  const body = await response.json();

  expect(response.status()).toBe(200);
  expect(body.ok).toBe(true);
  expect(body.session.accessExpiresAt).toBeGreaterThan(Math.floor(Date.now() / 1000));
});
