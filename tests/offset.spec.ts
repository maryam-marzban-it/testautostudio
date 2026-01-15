// spec: testfall.txt
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Offset Tests', () => {
  test('TC_OFFSET_001: Set commentary offset from backoffice', async ({ page }) => {
    // Precondition: User has access to backoffice; broadcast is available
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'backofficeuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to backoffice
    await page.goto('/backoffice/broadcasts/1');
    
    // Set commentary offset
    await page.click('[data-testid="offset-settings"]');
    await page.fill('[data-testid="offset-input"]', '5');
    await page.click('[data-testid="save-offset"]');
    
    // Verify offset is saved
    await expect(page.locator('[data-testid="offset-saved-message"]')).toBeVisible();
  });

  test('TC_OFFSET_002: Set commentary offset from commentary page', async ({ page }) => {
    // Precondition: User has access to commentary interface
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'commentator@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to commentary page
    await page.goto('/broadcasts/1/comment');
    
    // Set offset from commentary interface
    await page.click('[data-testid="offset-control"]');
    await page.fill('[data-testid="offset-value"]', '3');
    await page.click('[data-testid="apply-offset"]');
    
    // Verify offset is applied
    await expect(page.locator('[data-testid="offset-applied-indicator"]')).toBeVisible();
  });

  test('TC_OFFSET_003: Verify offset affects broadcast sync', async ({ page }) => {
    // Precondition: Offset has been set in backoffice or commentary page
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'viewer@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Set offset first
    await page.goto('/broadcasts/1/comment');
    await page.click('[data-testid="offset-control"]');
    await page.fill('[data-testid="offset-value"]', '2');
    await page.click('[data-testid="apply-offset"]');
    
    // Verify sync is affected
    await expect(page.locator('[data-testid="sync-indicator"]')).toContainText('2s offset');
  });

  test('TC_OFFSET_004: Offset value persists across sessions', async ({ page }) => {
    // Precondition: Offset has been set for a broadcast
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'persistentuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Set offset and logout
    await page.goto('/broadcasts/1/comment');
    await page.click('[data-testid="offset-control"]');
    await page.fill('[data-testid="offset-value"]', '4');
    await page.click('[data-testid="apply-offset"]');
    await page.click('[data-testid="logout"]');
    
    // Login again and verify offset persists
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'persistentuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    await page.goto('/broadcasts/1/comment');
    
    // Verify offset value is still there
    await expect(page.locator('[data-testid="offset-value"]')).toHaveValue('4');
  });
});