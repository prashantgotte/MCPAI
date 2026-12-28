const { test, expect } = require('@playwright/test');

test('signs in, adds iPhone X, and verifies it in checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.getByLabel('Username:').fill('rahulshettyacademy');
  await page.getByLabel('Password:').fill('Learning@830$3mK2');
  await page.getByRole('radio', { name: 'User' }).check();
  await page.getByRole('button', { name: 'Okay' }).click();
  await page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' }).check();
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL(/\/angularpractice\/shop$/);
  await expect(page.getByRole('heading', { name: 'Shop Name' })).toBeVisible();

  const iphoneXCard = page.locator('.card').filter({
    has: page.getByRole('link', { name: 'iphone X' }),
  });
  await iphoneXCard.getByRole('button', { name: /Add/ }).click();
  await expect(page.getByText('Checkout ( 1 )')).toBeVisible();

  await page.getByText('Checkout ( 1 )').click();

  const iphoneXCartRow = page.getByRole('row').filter({
    has: page.getByRole('link', { name: 'iphone X' }),
  });
  await expect(iphoneXCartRow).toBeVisible();
  await expect(iphoneXCartRow.getByRole('spinbutton')).toHaveValue('1');
  await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
});
