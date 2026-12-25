# Elite Store — Modern E-Commerce Web App

A fully responsive, feature-rich e-commerce frontend built with **React**, **TypeScript**, **Vite** and **Tailwind CSS**. It delivers a complete shopping experience — product discovery, cart and wishlist management, a multi-step checkout, profile management and an in-app messaging center — running entirely in the browser.

[![Live Demo](https://img.shields.io/badge/Live_Demo-elite--store--nine.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://elite-store-nine.vercel.app/)
[![React](https://img.shields.io/badge/React-18-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

**Live Demo:** https://elite-store-nine.vercel.app/

## Features

- **Dark / light mode** — instant theme switching with `localStorage` persistence.
- **User authentication** — simulated login and registration with form validation.
- **Product catalog** — product cards with hover effects, image carousels and quick-add actions.
- **Product quick view** — detailed modal with image gallery, color and size selection and add-to-cart.
- **Advanced filtering & sorting** — filter by category, price range and search query, and sort results in any order.
- **Shopping cart** — add or remove items, update quantities, and see subtotal, tax and shipping totals.
- **Wishlist** — save favourite products for later and move them to the cart.
- **Multi-step checkout** — Shipping → Payment → Review → Complete wizard with a progress indicator, order summary, tax and shipping calculation.
- **User profile dashboard** — tabbed view with profile details, orders, saved addresses and payment methods.
- **In-app messaging center** — WhatsApp-style support chat with unread badges and simulated auto-replies.
- **Toast notifications** — contextual feedback for cart, wishlist and checkout actions.
- **Pagination** — smooth navigation across product listings.
- **Local persistence** — cart, wishlist, theme, user data and messages survive page reloads.
- **Fully responsive** — optimised layouts for mobile, tablet and desktop.

## Tech Stack

| Layer            | Technologies                                                      |
| ---------------- | ----------------------------------------------------------------- |
| **Frontend**     | React 18, TypeScript 5, Vite 5                                    |
| **Styling**      | Tailwind CSS 3, PostCSS, Autoprefixer                             |
| **State**        | React Context API (`Auth`, `Theme`, `Toast`, `Message`) + `useLocalStorage` hook |
| **Icons**        | [Lucide React](https://lucide.dev)                                |
| **Data**         | Mock product catalogue in `src/data/products.ts`                  |
| **Linting**      | ESLint with React and TypeScript plugins                          |
| **Deployment**   | Vercel                                                            |

## Project Structure

```text
Elite-Store/
├── src/
│   ├── components/       # Header, product cards, modals, cart, filters, pagination, toasts
│   ├── contexts/         # AuthContext, ThemeContext, ToastContext, MessageContext
│   ├── data/             # Mock product data
│   ├── hooks/            # useLocalStorage and other custom hooks
│   ├── types/            # Shared TypeScript interfaces
│   ├── App.tsx           # Application shell and view composition
│   ├── main.tsx          # React entry point
│   └── index.css         # Tailwind layers and global styles
├── index.html            # HTML entry point
├── tailwind.config.js
├── vite.config.ts
├── eslint.config.js
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm (or pnpm / yarn)

### 1. Clone the repository

```bash
git clone https://github.com/frksarkar/Elite-Store.git
cd Elite-Store
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production

```bash
npm run build
npm run preview
```

## Available Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the Vite development server   |
| `npm run build`   | Build the production bundle         |
| `npm run preview` | Preview the production build        |
| `npm run lint`    | Run ESLint                          |

## UI Highlights

- **Product cards** — hover effects, image carousel and quick-add buttons.
- **Checkout flow** — four-step wizard (Shipping, Payment, Review, Complete) with a progress indicator.
- **Message center** — chat interface with unread badges and simulated agent replies.
- **Profile dashboard** — tabbed layout for orders, addresses and payment methods.
- **Filter sidebar** — collapsible on mobile and persistent on desktop.

## Notes

- This is a **frontend-only** demo — all data is stored in `localStorage` and no backend or real payments are involved.
- Authentication is **simulated**: any valid email and a password of 6 or more characters works.
- Messaging uses **mock agents** with auto-replies for demonstration purposes.
- Product images are sourced from **Pexels**.

## Contributing

Contributions, issues and feature requests are welcome.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add an amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

## License

Distributed under the [MIT License](LICENSE).

## Author

**Omar Faruk Sarkar** — Full-Stack Engineer

- GitHub: [@frksarkar](https://github.com/frksarkar)
- Portfolio: [frksarkar.com](https://www.frksarkar.com)
- LinkedIn: [frk-sarkar](https://www.linkedin.com/in/frk-sarkar/)
- Email: [frksarkar1@gmail.com](mailto:frksarkar1@gmail.com)
