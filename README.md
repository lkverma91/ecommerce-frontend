# ShopNow — React E-Commerce App

A fully featured frontend e-commerce application built with React JS, inspired by Amazon. Includes a theme color switcher, full product browsing experience, shopping cart, wishlist, checkout flow, and more.

---

## Features

- **Home Page** — Hero banner carousel, category grid, product sections (Best Sellers, Deals, New Arrivals)
- **Products Page** — Browse all products with filters (category, price, rating) and sorting
- **Product Detail Page** — Image gallery, pricing, features, reviews, related products
- **Shopping Cart** — Add/remove items, update quantity, order summary
- **Checkout** — Multi-step form (Shipping → Payment → Review) with validation
- **Order Confirmation** — Order ID, delivery estimate, tracking timeline
- **Wishlist** — Save favorite products, add to cart directly
- **Login/Register** — Sign in & create account UI with form validation
- **Theme Switcher** — Switch between 6 color themes in real-time
- **Persistent State** — Cart, wishlist, and theme saved in localStorage
- **Responsive Design** — Works on mobile, tablet, and desktop

---

## Theme Options

Click the **🎨 Theme** button in the top navigation bar to switch themes:

| Theme | Description |
|-------|-------------|
| Amazon Classic | Default orange & dark blue |
| Ocean Blue | Professional blue tones |
| Forest Green | Nature-inspired green |
| Royal Purple | Rich purple palette |
| Dark Mode | Dark background with orange accents |
| Rose Gold | Elegant pink/rose tones |

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| React Router DOM v6 | Client-side routing |
| Context API | State management (Cart, Wishlist, Theme) |
| CSS Custom Properties | Dynamic theming |
| localStorage | Persistent state |

---

## Getting Started

### Prerequisites

- Node.js v16 or higher
- npm v8 or higher

### Installation & Running

```bash
# 1. Clone or navigate to the project folder
cd ecommerce-frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Banner/          # Hero carousel banner
│   ├── CartItem/        # Individual cart item row
│   ├── CategorySection/ # Category grid
│   ├── Footer/          # Site footer
│   ├── Navbar/          # Top navigation bar
│   ├── ProductCard/     # Product card tile
│   ├── StarRating/      # Star rating display
│   └── ThemeSwitcher/   # Theme picker dropdown
├── context/
│   ├── CartContext.jsx    # Cart state & actions
│   ├── ThemeContext.jsx   # Theme state & CSS variables
│   └── WishlistContext.jsx
├── data/
│   └── products.js      # All dummy product data
├── pages/
│   ├── Home/            # Homepage
│   ├── Products/        # Product listing with filters
│   ├── ProductDetail/   # Single product view
│   ├── Cart/            # Shopping cart
│   ├── Checkout/        # Multi-step checkout
│   ├── OrderConfirmation/
│   ├── Login/           # Sign in / Register
│   └── Wishlist/
├── App.jsx              # Root with routing
├── main.jsx             # React entry point
└── index.css            # Global styles & CSS variables
```

---

## Pages & Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/products` | All Products |
| `/products?category=electronics` | Filtered by category |
| `/products?search=laptop` | Search results |
| `/product/:id` | Product Detail |
| `/cart` | Shopping Cart |
| `/checkout` | Checkout |
| `/order-confirmation` | Order Success |
| `/login` | Sign In / Register |
| `/wishlist` | Saved Items |

---

## Dummy Data

25 products across 8 categories:
- Electronics (MacBook, iPhone, Samsung TV, Sony Headphones, iPad, Canon Camera)
- Clothing (Oxford shirt, Chino pants, Running jacket, Denim jeans)
- Books (Atomic Habits, Psychology of Money, Clean Code)
- Home & Kitchen (Instant Pot, Dyson Vacuum, Nespresso)
- Sports (Yoga Mat, Dumbbell Set, Nike Pegasus)
- Beauty (Cetaphil, Fenty Foundation)
- Toys (LEGO Technic, Nintendo Switch)
- Food & Grocery (Green Tea, Protein Powder)

---

## Notes

- This is a **frontend-only** demo — no real backend or payments
- All form submissions (login, checkout) simulate a response and redirect
- Product images are loaded from Unsplash (requires internet)
