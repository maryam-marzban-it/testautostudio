// spec: testfall.txt
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Venue Tests', () => {
  test('TC_VENUE_001: Enable remote control for a venue', async ({ page }) => {
    // Precondition: User is logged in and has venue access
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'venueadmin@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to venue settings
    await page.goto('/venues/1/settings');
    
    // Enable remote control
    await page.check('[data-testid="enable-remote-control"]');
    await page.click('[data-testid="save-venue-settings"]');
    
    // Verify remote control is enabled
    await expect(page.locator('[data-testid="remote-control-enabled"]')).toBeVisible();
    await expect(page.locator('[data-testid="success-message"]')).toContainText('Remote control enabled');
  });

  test('TC_VENUE_002: Verify auto filming based on backoffice schedule', async ({ page }) => {
    // Precondition: Remote Control enabled; valid schedule set in backoffice
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'filming@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to venue with auto filming
    await page.goto('/venues/1/filming');
    
    // Verify auto filming is based on schedule
    await expect(page.locator('[data-testid="auto-filming-enabled"]')).toBeVisible();
    await expect(page.locator('[data-testid="schedule-based-filming"]')).toBeVisible();
    
    // Verify filming starts with scheduled broadcast
    await expect(page.locator('[data-testid="filming-status"]')).toContainText('Auto');
  });

  test('TC_VENUE_003: Access broadcasts from venue page', async ({ page }) => {
    // Precondition: User is logged in and has venue access
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'venueuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to venue page
    await page.goto('/venues/1');
    
    // Access broadcasts from venue
    await page.click('[data-testid="venue-broadcasts"]');
    
    // Verify broadcasts are accessible
    await expect(page.locator('[data-testid="venue-broadcasts-list"]')).toBeVisible();
    await expect(page.locator('[data-testid="broadcast-item"]').first()).toBeVisible();
  });

  test('TC_VENUE_004: Access venue via access link without login', async ({ page }) => {
    // Precondition: Access link is generated in backoffice for a venue with remote control enabled
    
    // Navigate directly via access link (no login required)
    await page.goto('/venue-access/abc123def456');
    
    // Verify venue access without login
    await expect(page.locator('[data-testid="venue-interface"]')).toBeVisible();
    await expect(page.locator('[data-testid="remote-control-panel"]')).toBeVisible();
    
    // Verify no login prompt
    await expect(page.locator('[data-testid="login-form"]')).not.toBeVisible();
    
    // Verify access link functionality
    await expect(page.locator('[data-testid="access-link-active"]')).toBeVisible();
  });
});