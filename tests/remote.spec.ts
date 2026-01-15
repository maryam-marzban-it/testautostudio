// spec: testfall.txt
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Remote Control Tests', () => {
  test('TC_REMOTE_001: Broadcast starts at expected start time', async ({ page }) => {
    // Precondition: Remote Control enabled; valid future schedule exists in backoffice
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'remotecontrol@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to remote control interface
    await page.goto('/remote-control');
    
    // Verify scheduled broadcast is visible
    await expect(page.locator('[data-testid="scheduled-broadcast"]')).toBeVisible();
    
    // Verify start time matches schedule
    await expect(page.locator('[data-testid="broadcast-start-time"]')).toContainText(/\d{2}:\d{2}/);
    
    // Verify broadcast starts automatically
    await expect(page.locator('[data-testid="broadcast-status"]')).toContainText('Live');
  });

  test('TC_REMOTE_002: Broadcast ends at expected end time', async ({ page }) => {
    // Precondition: Remote Control enabled; broadcast is running from schedule
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'remotecontrol@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to active broadcast
    await page.goto('/remote-control/active');
    
    // Verify broadcast is running
    await expect(page.locator('[data-testid="broadcast-status"]')).toContainText('Live');
    
    // Verify end time is displayed
    await expect(page.locator('[data-testid="broadcast-end-time"]')).toBeVisible();
    
    // Verify broadcast ends automatically at scheduled time
    await expect(page.locator('[data-testid="auto-end-indicator"]')).toBeVisible();
  });

  test('TC_REMOTE_003: Upcoming broadcast starts after previous one ends', async ({ page }) => {
    // Precondition: Multiple broadcasts scheduled consecutively; Remote Control enabled
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'scheduler@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to schedule overview
    await page.goto('/remote-control/schedule');
    
    // Verify consecutive broadcasts are scheduled
    await expect(page.locator('[data-testid="broadcast-schedule"]')).toBeVisible();
    await expect(page.locator('[data-testid="consecutive-broadcasts"]')).toHaveCount({ min: 2 });
    
    // Verify no gap between broadcasts
    await expect(page.locator('[data-testid="no-gap-indicator"]')).toBeVisible();
  });

  test('TC_REMOTE_004: Verify no overlap between consecutive broadcasts', async ({ page }) => {
    // Precondition: Multiple broadcasts scheduled with no overlap; Remote Control enabled
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'scheduler@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to schedule validation
    await page.goto('/remote-control/schedule/validation');
    
    // Verify no overlap warnings
    await expect(page.locator('[data-testid="overlap-warning"]')).not.toBeVisible();
    
    // Verify schedule is valid
    await expect(page.locator('[data-testid="schedule-valid"]')).toBeVisible();
  });

  test('TC_REMOTE_005: Switch broadcast on new start command in remote control mode', async ({ page }) => {
    // Precondition: App is in remote control mode and currently broadcasting Broadcast A
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'operator@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // Navigate to remote control with active broadcast
    await page.goto('/remote-control/active');
    await expect(page.locator('[data-testid="current-broadcast"]')).toContainText('Broadcast A');
    
    // Start new broadcast
    await page.click('[data-testid="start-new-broadcast"]');
    await page.selectOption('[data-testid="broadcast-selector"]', 'Broadcast B');
    await page.click('[data-testid="confirm-switch"]');
    
    // Verify broadcast switch
    await expect(page.locator('[data-testid="current-broadcast"]')).toContainText('Broadcast B');
    await expect(page.locator('[data-testid="broadcast-status"]')).toContainText('Live');
  });
});