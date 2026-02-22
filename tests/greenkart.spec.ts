import { test, expect } from '@playwright/test';

// spec: specs/greenkart.test.plan.md
// seed: tests/seed.spec.ts

test.describe('Product Browsing & Search', () => {
  test('Browse all products and verify display', async ({ page }) => {
    // 1. Open the homepage.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    // All products are listed with name, price, image, and 'ADD TO CART' button.
    const products = await page.locator('.product').all();
    for (const product of products) {
      await expect(product.locator('img')).toBeVisible();
      await expect(product.locator('h4')).toBeVisible();
      await expect(product.locator('.product-price')).toBeVisible();
      await expect(product.locator('button:has-text("ADD TO CART")')).toBeVisible();
    }
  });

  test('Search for a valid product', async ({ page }) => {
    // 1. Type 'Tomato' in the search box.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox').fill('Tomato');
    // Only 'Tomato - 1 Kg' is displayed.
    await expect(page.locator('.product:has-text("Tomato - 1 Kg")')).toBeVisible();
    await expect(page.locator('.product')).toHaveCount(1);
  });

  test('Search for an invalid product', async ({ page }) => {
    // 1. Type 'xyz' in the search box.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox').fill('xyz');
    // 'Sorry, no products matched your search!' message is shown.
    await expect(page.locator('.no-results')).toBeVisible();
    await expect(page.locator('.product')).toHaveCount(0);
  });
});


test.describe('Cart Functionality', () => {
  test('Add product to cart', async ({ page }) => {
    // 1. Search for 'Tomato'.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox').fill('Tomato');
    // 2. Click 'ADD TO CART' for 'Tomato'.
    await page.locator('.product:has-text("Tomato - 1 Kg") button:has-text("ADD TO CART")').click();
    // Cart item count and price update to 1 and 16.
    await expect(page.locator('.cart-info span')).toHaveText('1');
    await expect(page.locator('.cart-info .cart-price')).toHaveText('16');
  });

  test('View cart after adding item', async ({ page }) => {
    // 1. Click 'Cart' in header.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox').fill('Tomato');
    await page.locator('.product:has-text("Tomato - 1 Kg") button:has-text("ADD TO CART")').click();
    await page.getByRole('link', { name: 'Cart' }).click();
    // Cart displays 'Tomato - 1 Kg', quantity, and price.
    await expect(page.locator('.cart-items:has-text("Tomato - 1 Kg")')).toBeVisible();
    await expect(page.locator('.cart-items .quantity')).toHaveText('1');
    await expect(page.locator('.cart-items .price')).toHaveText('16');
  });

  test('Remove item from cart', async ({ page }) => {
    // 1. Click '×' to remove 'Tomato' from cart.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox').fill('Tomato');
    await page.locator('.product:has-text("Tomato - 1 Kg") button:has-text("ADD TO CART")').click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.locator('.cart-items .remove').click();
    // Cart is empty, item count and price reset to 0.
    await expect(page.locator('.cart-info span')).toHaveText('0');
    await expect(page.locator('.cart-info .cart-price')).toHaveText('0');
    await expect(page.locator('.cart-empty')).toBeVisible();
  });
});


test.describe('Checkout Flow', () => {
  test('Checkout with empty cart', async ({ page }) => {
    // 1. Click 'Cart' and 'PROCEED TO CHECKOUT'.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    // 'You cart is empty!' message is shown.
    await expect(page.locator('.cart-empty')).toBeVisible();
  });

  test('Checkout with item in cart', async ({ page }) => {
    // 1. Add 'Tomato' to cart and proceed to checkout.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox').fill('Tomato');
    await page.locator('.product:has-text("Tomato - 1 Kg") button:has-text("ADD TO CART")').click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    // Checkout page displays item, price, promo code, and 'Place Order' button.
    await expect(page.locator('.checkout-items:has-text("Tomato - 1 Kg")')).toBeVisible();
    await expect(page.locator('.checkout-price')).toHaveText('16');
    await expect(page.getByRole('textbox', { name: 'Enter promo code' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Place Order' })).toBeVisible();
  });

  test('Checkout validation - missing country or terms', async ({ page }) => {
    // 1. On country selection, click 'Proceed' without selecting country or agreeing to terms.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/country');
    await page.getByRole('button', { name: 'Proceed' }).click();
    // 'Please accept Terms & Conditions - Required' message is shown.
    await expect(page.locator('.error:has-text("Please accept Terms & Conditions - Required")')).toBeVisible();
  });
});


test.describe('Offers & Navigation', () => {
  test('Navigate to offers page', async ({ page }) => {
    // 1. Click 'Top Deals' in header.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('link', { name: 'Top Deals' }).click();
    // Offers page opens in new tab.
    // Validate new tab is opened and offers are visible
    const [offersPage] = await Promise.all([
      page.waitForEvent('popup'),
      page.getByRole('link', { name: 'Top Deals' }).click()
    ]);
    await expect(offersPage.locator('.offers')).toBeVisible();
  });

  test('Navigate to external page', async ({ page }) => {
    // 1. Click 'Flight Booking' in header.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const [flightPage] = await Promise.all([
      page.waitForEvent('popup'),
      page.getByRole('link', { name: 'Flight Booking' }).click()
    ]);
    // External flight booking page opens.
    await expect(flightPage).toHaveURL(/dropdownsPractise/);
  });
});


test.describe('Error Handling & Edge Cases', () => {
  test('Invalid search keyword', async ({ page }) => {
    // 1. Type random string in search box.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox').fill('randomstring');
    // 'Sorry, no products matched your search!' message is shown.
    await expect(page.locator('.no-results')).toBeVisible();
  });

  test('Checkout without items', async ({ page }) => {
    // 1. Try to checkout with empty cart.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    // Cannot proceed, 'You cart is empty!' message is shown.
    await expect(page.locator('.cart-empty')).toBeVisible();
  });
});
