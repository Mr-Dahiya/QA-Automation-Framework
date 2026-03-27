import { test, expect } from '@playwright/test';
import { user } from '../../utils/testData';

test.describe('Login UI Tests', () => {

  test('Valid Login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', user.validUsername);
    await page.fill('#password', user.validPassword);
    await page.click('#login-button');

    await expect(page).toHaveURL(/inventory/);
  });

  test('Invalid Login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', user.invalidUsername);
    await page.fill('#password', user.invalidPassword);
    await page.click('#login-button');

    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

});