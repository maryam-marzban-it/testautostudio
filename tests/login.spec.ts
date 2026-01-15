// spec: testfall.txt
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
  test('TC_LOGIN_001: Login with valid credentials', async ({ page }) => {
    // Precondition: User is registered with proper permissions
    
    // 1. Navigate to the login page
    await page.goto('/login');
    
    // 2. Enter valid username and password
    await page.fill('[data-testid="username"]', 'validuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    
    // 3. Click login button
    await page.click('[data-testid="login-button"]');
    
    // 4. Verify successful login and redirection to dashboard
    await expect(page).toHaveURL(/.*dashboard.*/);
    await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();
  });
});