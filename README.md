# 🛍️ Elite Store – Modern E-commerce Web App

> A fully responsive, feature-rich e-commerce application built with **React**, **TypeScript**, and **Tailwind CSS**. Supports dark mode, user authentication, cart & wishlist management, checkout flow, real-time messaging, and more — all running locally with zero backend!

[![React](https://img.shields.io/badge/React-18.x-blue?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?logo=tailwind-css)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🌐 Live Demo

> [https://elite-store-nine.vercel.app/](https://elite-store-nine.vercel.app/).

---

## ✨ Features

- 🌓 **Dark/Light Mode Toggle** – Seamless theme switching with localStorage persistence.
- 🔐 **User Authentication** – Simulated login/register with form validation.
- 🛒 **Shopping Cart** – Add/remove items, update quantity, view subtotal, tax, shipping.
- ❤️ **Wishlist** – Save favorite products for later.
- 🔍 **Advanced Filtering & Sorting** – By category, price range, search query, and sort order.
- 📱 **Fully Responsive UI** – Works on mobile, tablet, and desktop.
- 💬 **In-App Messaging Center** – Simulated support chat with auto-replies.
- 📦 **Multi-step Checkout** – Shipping → Payment → Review → Confirmation.
- 📝 **User Profile Management** – View orders, manage addresses & payment methods.
- 🧾 **Toast Notifications** – Context-aware feedback for actions (e.g., “Added to Cart”).
- 📄 **Pagination** – Smooth navigation across product listings.
- 🧩 **Product Modals** – Detailed view with image gallery, color/size selection, and quick-add.
- 💾 **Local Storage Persistence** – Cart, wishlist, user data, and theme survive page reloads.

---

## 🛠️ Tech Stack

| Layer        | Technologies                                      |
| ------------ | ------------------------------------------------- |
| **Frontend** | React 18, TypeScript, Vite                        |
| **Styling**  | Tailwind CSS, PostCSS, Autoprefixer               |
| **State**    | React Context API + Custom `useLocalStorage` hook |
| **Icons**    | [Lucide React](https://lucide.dev)                |
| **Linting**  | ESLint (with React & TypeScript plugins)          |
| **Data**     | Mock JSON in `src/data/products.ts`               |

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ v18
- npm or pnpm/yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/frksarkar/Elite-Store.git
cd Elite-Store

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open your browser at [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
Elite-Store/
├── src/
│   ├── components/       # Reusable UI components
│   ├── contexts/         # React Context providers (Auth, Theme, Toast, Messages)
│   ├── data/             # Mock product data
│   ├── hooks/            # Custom hooks (e.g., useLocalStorage)
│   ├── types/            # TypeScript interfaces
│   └── App.tsx           # Main app logic
├── public/               # Static assets (favicon, etc.)
├── index.html            # Entry HTML
└── vite.config.ts        # Vite config
```

---

## 🧪 Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Starts development server         |
| `npm run build`   | Builds for production             |
| `npm run preview` | Locally previews production build |
| `npm run lint`    | Runs ESLint                       |

---

## 🎨 UI Highlights

- **Product Cards**: Hover effects, image carousel, quick-add buttons.
- **Checkout Flow**: 4-step wizard with progress indicator.
- **Message Center**: WhatsApp-like chat interface with unread badges.
- **Profile Dashboard**: Tabbed layout for orders, addresses, payments.
- **Filter Sidebar**: Collapsible on mobile, persistent on desktop.

---

## 📝 Notes

- This is a **frontend-only** demo. All data is stored in `localStorage`.
- Authentication is **simulated** (no real backend). Any email + 6+ char password works.
- Messaging uses **mock agents** with auto-replies for demo purposes.
- Product images are sourced from **Pexels** (free license).

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

---

## 👤 Author

**Omar Faruk Sarkar**  
GitHub: [@Omar-Faruk-Sarkar](https://github.com/frksarkar)  
Portfolio: *(faruksarkar.com)*
