# 🌿 FloraVision

A responsive React plant store landing page featuring a hero section, trendy and top-selling plant listings, customer reviews, and a newsletter footer — all styled with glassmorphism and a nature-inspired dark theme.

---

## Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9+ (comes with Node) or [Yarn](https://yarnpkg.com/)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/floravision.git
cd floravision
```

### 2. Install dependencies

```bash
npm install
```

or with Yarn:

```bash
yarn
```

### 3. Start the development server

```bash
npm run dev
```

or with Yarn:

```bash
yarn dev
```

The app will be available at **http://localhost:5173** (Vite default).

---

## Project Structure

```
src/
├── assets/
│   └── images/          # All image assets (logos, plant photos, profile pics)
├── components/
│   ├── Navbar.jsx
│   ├── HeroSection.jsx
│   ├── PlantCard.jsx
│   ├── TrendyPlants.jsx
│   ├── TopSellingPlants.jsx
│   ├── CustomerReview.jsx
│   ├── OurBestSection.jsx
│   ├── StarRating.jsx
│   └── Footer.jsx
├── utils/
│   └── constants.js     # Shared styles (glassStyle) and data (plantsInfo, customerReviews)
└── HomePage.jsx
```

---

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` folder. Preview the production build locally with:

```bash
npm run preview
```

---

## Tech Stack

- [React](https://react.dev/) — UI library
- [Vite](https://vitejs.dev/) — build tool and dev server
- [Tailwind CSS](https://tailwindcss.com/) — utility-first styling
- [Lucide React](https://lucide.dev/) — icons

---

## Tailwind CSS Setup

If Tailwind isn't configured yet, run:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Then make sure your `tailwind.config.js` includes your source files:

```js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

And import Tailwind in your `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## Responsive Breakpoints

The UI is designed mobile-first using Tailwind's standard breakpoints:

| Breakpoint | Width      | Layout         |
|------------|------------|----------------|
| default    | < 640px    | Single column  |
| `sm`       | ≥ 640px    | 2-column cards |
| `lg`       | ≥ 1024px   | Full desktop   |

Large-screen layouts are preserved exactly as originally designed.
