# Modo — Online Gift Shop
 
Exclusive Gifts Shop: a front-end e-commerce interface for an online store selling exclusive gifts.

## Screenshot

![Modo: the catalog on desktop and a product page on mobile](./public/modo-readme.webp)
 
## Links
 
- **Live site:** [marina-kovaleva-jsf.vercel.app](https://marina-kovaleva-jsf.vercel.app/)
- **Repository:** [github.com/M-Kovaleva/marina-kovaleva-JSF](https://github.com/M-Kovaleva/marina-kovaleva-JSF)
 
## About the project
 
A responsive e-commerce frontend built as a course project at Noroff, using React, TypeScript, React Router, and Bootstrap.
The project fetches products from the Noroff Online Shop API and lets users browse, search, view product details, manage a cart, and complete a mock checkout. All product data comes from the [Noroff Online Shop API](https://docs.noroff.dev/docs/v2/basic/online-shop).
 
## Features
 
- Product catalog fetched from a live API
- Live search / filtering by product title
- Product details page with description, tags, rating, and reviews
- Shopping cart with adjustable quantities and item removal
- Cart persisted in `localStorage`, shared across the app via React Context
- Toast notifications for cart actions (add / remove)
- Checkout flow ending in a confirmation page
- Contact page with validated form (name, subject, email, message)
- Loading and error states for all API requests, with a way back to the catalog
- Fully responsive layout (desktop, tablet, mobile)
- Accessible markup (labelled controls, `alt` text, ARIA attributes)
 
## Built with
 
- [React](https://react.dev/) — component-based UI
- [TypeScript](https://www.typescriptlang.org/) — static typing
- [Vite](https://vite.dev/) — build tool and dev server
- [React Router](https://reactrouter.com/) — client-side routing
- [Bootstrap 5](https://getbootstrap.com/) — layout and styling
- React Context — shared shopping cart state
- ESLint + Prettier — code quality and formatting
 
## Pages
 
| Page             | Route          |
| ---------------- | -------------- |
| Home / Catalog   | `/`            |
| Product details  | `/product/:id` |
| Cart             | `/cart`        |
| Checkout success | `/success`     |
| Contact          | `/contact`     |
 
## Project structure
 
```
src/
├── components/   — reusable UI components (ProductCard, FormField, CtaButton, ...)
├── context/      — CartContext / CartProvider (global cart state)
├── hooks/        — custom hooks (useCart, useFetch)
├── pages/        — one component per route
├── services/     — API calls (productService)
└── types/        — shared TypeScript types
```
 
## Getting started
 
### Prerequisites
 
- Node.js
- npm
 
### Installation
 
1. Clone the repository:
   ```bash
   git clone https://github.com/M-Kovaleva/marina-kovaleva-JSF.git
   ```
2. Navigate to the project directory:
   ```bash
   cd marina-kovaleva-JSF
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local address shown in the terminal (usually `http://localhost:5173`).
 
### Other scripts
 
```bash
npm run build    # production build
npm run lint     # check code with ESLint
npm run format   # format code with Prettier
```
 
## API
 
This project uses the public [Noroff Online Shop API](https://docs.noroff.dev/docs/v2/basic/online-shop):
 
- `GET /online-shop` — list of products
- `GET /online-shop/<id>` — single product by id
 
No API key or authentication is required.
 
## Improvements (Portfolio 2, December 2026)
 
Based on teacher feedback on the JavaScript Frameworks course assignment.
 
| Improvement | Commit |
| --- | --- |
| The product error screen has a link back to the catalog | [20790a5](https://github.com/M-Kovaleva/marina-kovaleva-JSF/commit/20790a54a7d3725722ba5ff60fffe0b5d1e1e33c) |
| The saved cart is read safely: broken data in `localStorage` no longer crashes the app | [138198c](https://github.com/M-Kovaleva/marina-kovaleva-JSF/commit/138198c488f3482248d6b0c0a928f179facd9eaf) |
| Inline style objects moved into `index.css` | [740e7fa](https://github.com/M-Kovaleva/marina-kovaleva-JSF/commit/740e7fa0ef14547ac281ab68eb77fa7be6d0dcb3) |
| Code formatted with Prettier | [b4a4fae](https://github.com/M-Kovaleva/marina-kovaleva-JSF/commit/b4a4faead4f395f238d51e0ee668742ed9f4c61d) |
 
## Contact
 
Marina Kovaleva — [owlet.savvina@gmail.com](mailto:owlet.savvina@gmail.com)
 