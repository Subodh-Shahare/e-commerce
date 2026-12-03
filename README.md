# Northstar — E-commerce Website

A responsive React e-commerce storefront built with Vite. It includes product browsing, product details, search, category filters, sorting, a global shopping cart, quantity controls, and a simulated checkout.

## Requirements
- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally
1. Extract the project ZIP.
2. Open the extracted `commerce-store` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Features
- Responsive landing page and product catalog
- Product search and category filters
- Sort by featured, price, or rating
- Product detail modal
- Cart state managed globally with React Context
- Add/remove products and update quantities
- Shipping calculation and simulated checkout
- Demo order confirmation (no real payment processing)

## Project structure
```text
commerce-store/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── data/
    │   └── products.js
    ├── context/
    │   └── CartContext.jsx
    └── components/
        ├── Header.jsx
        ├── ProductCard.jsx
        ├── CartDrawer.jsx
        └── CheckoutModal.jsx
```

## Notes
- Product catalog is sample data stored in `src/data/products.js`.
- Product photos load from Unsplash, so an internet connection is needed for those images.
- Checkout is simulated. No backend, database, authentication, payment gateway, or real order storage is connected yet.
