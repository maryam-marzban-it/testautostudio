// spec: testfall.txt
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Broadcast Tests', () => {
  test('TC_BROADCAST_001: Access list of broadcasts after login', async ({ page }) => {
    // Precondition: User is logged in
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'validuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // 1. Navigate to broadcasts page
    await page.goto('/broadcasts');
    
    // 2. Verify broadcasts list is displayed
    await expect(page.locator('[data-testid="broadcasts-list"]')).toBeVisible();
    
    // 3. Verify at least one broadcast is shown
    await expect(page.locator('[data-testid="broadcast-item"]').first()).toBeVisible();
  });

  test('TC_BROADCAST_002: Access broadcast comment feature', async ({ page }) => {
    // Precondition: User has access to at least one broadcast
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'validuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // 1. Navigate to a specific broadcast
    await page.goto('/broadcasts/1');
    
    // 2. Click on comment feature
    await page.click('[data-testid="comment-button"]');
    
    // 3. Verify comment interface is accessible
    await expect(page.locator('[data-testid="comment-interface"]')).toBeVisible();
  });

  test('TC_BROADCAST_003: Access broadcast graphics control', async ({ page }) => {
    // Precondition: User has graphics control permission for a broadcast
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'graphicsuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // 1. Navigate to broadcast with graphics permission
    await page.goto('/broadcasts/1');
    
    // 2. Access graphics control panel
    await page.click('[data-testid="graphics-control-button"]');
    
    // 3. Verify graphics controls are available
    await expect(page.locator('[data-testid="graphics-control-panel"]')).toBeVisible();
  });

  test('TC_BROADCAST_004: Access broadcast filming feature', async ({ page }) => {
    // Precondition: User has filming permission for a broadcast
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'filminguser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // 1. Navigate to broadcast with filming permission
    await page.goto('/broadcasts/1');
    
    // 2. Access filming controls
    await page.click('[data-testid="filming-controls-button"]');
    
    // 3. Verify filming interface is available
    await expect(page.locator('[data-testid="filming-interface"]')).toBeVisible();
  });
});