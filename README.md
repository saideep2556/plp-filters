# 🛍️ Shop.fake — Product Listing App

A clean, minimal multi-page e-commerce product listing app built with React, Vite, and Tailwind CSS. Browse products, filter by category, and view detailed product pages.

## 🔗 Live Demo
[\[Deploy link here\]](https://shopdotfake.vercel.app/)

---

## ✨ Features

- Browse 20 products from FakeStore API
- Filter by category — Electronics, Jewelery, Men's & Women's Clothing
- Live product count per filter
- Clean product detail page with full info
- Price converted from USD to INR
- WhatsApp enquiry button on product detail
- Star rating and review count
- Breadcrumb navigation
- Fully responsive — mobile + desktop
- Loading states across all pages

---

## 🛠️ Tech Stack

- React 18
- Vite
- React Router v6
- Tailwind CSS
- FakeStore API (free, no key needed)

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/saideep2556/plp-filters.git
cd plp-filters
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the project root:
```
VITE_WA_NUMBER=91xxxxxxxxxx
```

### 4. Run the app
```bash
npm run dev
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── FilterBar.jsx
│   ├── ProductGrid.jsx
│   └── ProductCard.jsx
├── layout/
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── MainLayout.jsx
├── pages/
│   ├── Homepage.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   └── NotFound.jsx
├── styles/
│   ├── App.css
│   └── Header.css
├── App.jsx
└── main.jsx
```

---

## 📄 Pages

| Route | Page | Description |
|---|---|---|
| `/` | Homepage | Hero section with Shop Now CTA |
| `/products` | Products | Full listing with category filter |
| `/products/:id` | ProductDetail | Single product with full details |
| `*` | 404 | Not found page |

---

## 🧠 Concepts Practiced

- React Router v6 — `createBrowserRouter`, `Route`, `Outlet`
- `useParams` — dynamic route segments
- `useEffect` — fetch on mount and on param change
- Derived state — filtering without extra useState
- Tailwind CSS — utility-first responsive styling
- Layout pattern — `MainLayout` with `Outlet`
- Environment variables in Vite

---