// spec: testfall.txt
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Comment Tests', () => {
  test('TC_COMMENT_001: Comment in remote mode displays video player', async ({ page }) => {
    // Precondition: User has remote access to a live broadcast
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'remoteuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // 1. Access broadcast in remote mode
    await page.goto('/broadcasts/1/comment?mode=remote');
    
    // 2. Navigate to comment section
    await expect(page.locator('[data-testid="comment-section"]')).toBeVisible();
    
    // 3. Verify video player is displayed
    await expect(page.locator('[data-testid="video-player"]')).toBeVisible();
  });

  test('TC_COMMENT_002: Comment in on-venue mode hides video player', async ({ page }) => {
    // Precondition: User is physically at the venue or granted on-venue access
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'venueuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // 1. Access broadcast in on-venue mode
    await page.goto('/broadcasts/1/comment?mode=on-venue');
    
    // 2. Navigate to comment section
    await expect(page.locator('[data-testid="comment-section"]')).toBeVisible();
    
    // 3. Verify video player is hidden
    await expect(page.locator('[data-testid="video-player"]')).not.toBeVisible();
  });

  test('TC_COMMENT_003: Switch between remote and on-venue comment modes', async ({ page }) => {
    // Precondition: User has access to both modes for the broadcast
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'dualuser@example.com');
    await page.fill('[data-testid="password"]', 'validpassword');
    await page.click('[data-testid="login-button"]');
    
    // 1. Start in remote mode
    await page.goto('/broadcasts/1/comment?mode=remote');
    await expect(page.locator('[data-testid="video-player"]')).toBeVisible();
    
    // 2. Switch to on-venue mode
    await page.click('[data-testid="on-venue-mode-button"]');
    
    // 3. Verify mode change affects video player visibility
    await expect(page.locator('[data-testid="video-player"]')).not.toBeVisible();
    
    // 4. Switch back to remote mode
    await page.click('[data-testid="remote-mode-button"]');
    
    // 5. Verify video player is shown again
    await expect(page.locator('[data-testid="video-player"]')).toBeVisible();
  });
});