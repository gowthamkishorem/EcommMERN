# ShoppyGlobe E-Commerce React App

A simple and responsive e-commerce web application built with React and Redux, featuring product listing, cart management, checkout, and payment.

## Features

- **Product Listing & Details**  
  Displays products with images, pricing (including discounts), ratings, and stock information.  
  Detailed product page with add to cart functionality.

- **Shopping Cart**  
  Manage cart items with quantity controls, real-time total price calculation, and removal of items.  
  Cart item count displayed dynamically in the navbar.

- **Checkout Page**  
  Review cart items, see total amount, remove individual items, or clear the cart.  
  Proceed to payment from checkout.

- **Payment Form**  
  Collects payment details (card number, expiry, CVV) with validation and simulated payment processing.  
  Shows success message upon payment completion.

- **Routing**  
  React Router setup for navigating between Home, Product Details, Cart, Checkout, and Payment pages.

- **Responsive Design**  
  Responsive layouts for product listings, cart items, checkout, and payment forms to support mobile and desktop screens.

## Installation

1. Clone the repository:  
   `git clone <your-repo-url>`

2. Install dependencies:  
   `npm install`

3. Start the development server:  
   `npm start`

## Usage

- Browse products from the homepage.
- Click products to see details.
- Add products to cart and manage quantities from cart page.
- Proceed to checkout and then payment.
- Payment form simulates processing with validations.

## File Structure

- `/src/components`: React components like ProductDetail, Cart, CartItem, CheckoutPage, PaymentForm, Header.
- `/src/redux`: Redux store setup and slices (e.g. cartSlice).
- `/public`: Static assets including favicon.

## Technologies

- React
- Redux (for state management)
- React Router (for navigation)
- CSS Flexbox and Media Queries (for responsive design)

## Notes

- The payment form uses simulated delays and does not process real payments.
- All product data is fetched from a dummy API endpoint.

## License

This project is for demonstration and educational purposes.

---

Feel free to customize it further to fit your exact project details and add instructions on deployment or testing if needed.
