# GreenKart Test Plan

## Application Overview

GreenKart is an online vegetable and fruit store. Users can browse products, search, add to cart, checkout, view offers, and navigate to external pages. This test plan covers all primary user flows, edge cases, and error handling.

## Test Scenarios

### 1. Product Browsing & Search

**Seed:** `tests/seed.spec.ts`

#### 1.1. Browse all products and verify display

**File:** `tests/product-browsing/happy-path.spec.ts`

**Steps:**
  1. Open the homepage.
    - expect: All products are listed with name, price, image, and 'ADD TO CART' button.

#### 1.2. Search for a valid product

**File:** `tests/product-browsing/search.spec.ts`

**Steps:**
  1. Type 'Tomato' in the search box.
    - expect: Only 'Tomato - 1 Kg' is displayed.

#### 1.3. Search for an invalid product

**File:** `tests/product-browsing/search-no-result.spec.ts`

**Steps:**
  1. Type 'xyz' in the search box.
    - expect: 'Sorry, no products matched your search!' message is shown.

### 2. Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add product to cart

**File:** `tests/cart/add-to-cart.spec.ts`

**Steps:**
  1. Search for 'Tomato'.
    - expect: 'Tomato - 1 Kg' is displayed.
  2. Click 'ADD TO CART' for 'Tomato'.
    - expect: Cart item count and price update to 1 and 16.

#### 2.2. View cart after adding item

**File:** `tests/cart/view-cart.spec.ts`

**Steps:**
  1. Click 'Cart' in header.
    - expect: Cart displays 'Tomato - 1 Kg', quantity, and price.

#### 2.3. Remove item from cart

**File:** `tests/cart/remove-item.spec.ts`

**Steps:**
  1. Click '×' to remove 'Tomato' from cart.
    - expect: Cart is empty, item count and price reset to 0.

### 3. Checkout Flow

**Seed:** `tests/seed.spec.ts`

#### 3.1. Checkout with empty cart

**File:** `tests/checkout/empty-cart-checkout.spec.ts`

**Steps:**
  1. Click 'Cart' and 'PROCEED TO CHECKOUT'.
    - expect: 'You cart is empty!' message is shown.

#### 3.2. Checkout with item in cart

**File:** `tests/checkout/checkout-with-item.spec.ts`

**Steps:**
  1. Add 'Tomato' to cart and proceed to checkout.
    - expect: Checkout page displays item, price, promo code, and 'Place Order' button.

#### 3.3. Checkout validation - missing country or terms

**File:** `tests/checkout/validation.spec.ts`

**Steps:**
  1. On country selection, click 'Proceed' without selecting country or agreeing to terms.
    - expect: 'Please accept Terms & Conditions - Required' message is shown.

### 4. Offers & Navigation

**Seed:** `tests/seed.spec.ts`

#### 4.1. Navigate to offers page

**File:** `tests/navigation/offers.spec.ts`

**Steps:**
  1. Click 'Top Deals' in header.
    - expect: Offers page opens in new tab.

#### 4.2. Navigate to external page

**File:** `tests/navigation/external-navigation.spec.ts`

**Steps:**
  1. Click 'Flight Booking' in header.
    - expect: External flight booking page opens.

### 5. Error Handling & Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 5.1. Invalid search keyword

**File:** `tests/errors/invalid-search.spec.ts`

**Steps:**
  1. Type random string in search box.
    - expect: 'Sorry, no products matched your search!' message is shown.

#### 5.2. Checkout without items

**File:** `tests/errors/checkout-without-items.spec.ts`

**Steps:**
  1. Try to checkout with empty cart.
    - expect: Cannot proceed, 'You cart is empty!' message is shown.
