# PRD: DARION Furniture — Landing Page
**Project Type:** Next.js + React Web Application  
**Scope:** Single Landing Page (Phase 1)  
**Design Reference:** Darion Furniture UI (uploaded mockup)

---

## 1. Project Overview

Build a premium furniture e-commerce landing page for the brand **DARION**. The aesthetic is **luxury minimalist** — warm neutrals (sand, cream, off-white), deep blacks, clean typography, and editorial-style photography placeholders. The layout follows modern e-commerce conventions with a floating navbar, full-width hero, feature bar, category grid, editorial promo section, and bestseller grid.

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Fonts | Google Fonts — `Cormorant Garamond` (display/headings) + `DM Sans` (body/UI) |
| Icons | `lucide-react` |
| Images | `next/image` with placeholder images from `https://images.unsplash.com` (furniture/interior themed) |
| Animations | Tailwind transitions + CSS keyframes |

---

## 3. Design Tokens

```css
/* Colors */
--color-bg: #FAFAF8;           /* warm off-white page background */
--color-black: #0F0F0F;        /* near-black for dark sections */
--color-sand: #C8B89A;         /* warm sand/tan accent */
--color-text-primary: #1A1A1A; /* main body text */
--color-text-muted: #6B6B6B;   /* secondary/caption text */
--color-white: #FFFFFF;
--color-badge-red: #E53E3E;    /* sale badge */
--color-badge-gray: #4A4A4A;   /* out of stock badge */

/* Typography */
--font-display: 'Cormorant Garamond', serif;   /* headings, hero, section titles */
--font-body: 'DM Sans', sans-serif;             /* nav, body copy, buttons, labels */

/* Spacing scale: use Tailwind defaults */
/* Border radius: rounded-2xl for cards, rounded-full for pills/badges */
```

---

## 4. File & Folder Structure

```
/
├── app/
│   ├── layout.tsx           ← Root layout (fonts, metadata)
│   ├── page.tsx             ← Landing page (imports all sections)
│   └── globals.css          ← Tailwind base + custom CSS variables
├── components/
│   ├── layout/
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FeatureBar.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── EditorialPromo.tsx
│   │   └── BestsellerGrid.tsx
│   └── ui/
│       ├── ProductCard.tsx
│       ├── CategoryCard.tsx
│       └── Badge.tsx
├── public/
│   └── (no local images needed — use Unsplash URLs)
├── tailwind.config.ts
└── package.json
```

---

## 5. Component Specifications

---

### 5.1 Navbar (`components/layout/Navbar.tsx`)

**Visual:** Floating pill/rounded-rectangle shape, white background, subtle shadow — sits above the hero as an overlay.

**Layout:** Horizontal flex row — Logo left | Nav links center | Icons right.

**Logo:**
- Text: `DARION` in `DM Sans`, font-weight 600, tracking-widest, ~14px
- Position: far left

**Navigation Links (center):**
- `Home ▾` | `Shop ▾` | `Product ▾` | `Blog ▾` | `Featured ▾`
- Font: DM Sans, 14px, font-weight 400
- Dropdowns: implement as hover-triggered (CSS only is fine for now, no actual dropdown content needed)
- Active state: slightly bolder

**Right Icons (icon row):**
- Search icon
- User/account icon
- Wishlist icon (heart with count badge `0`)
- Cart icon (bag with count badge `0`)
- Use `lucide-react` icons: `Search`, `User`, `Heart`, `ShoppingBag`
- Badges: small filled black circle with white number, top-right of icon

**Styling:**
- Container: `max-w-5xl mx-auto` white background, `rounded-full` or `rounded-2xl`, `px-6 py-3`, `shadow-md`
- Position: fixed top-4, left-0, right-0, z-50, centered
- Background: white/95 with backdrop blur

---

### 5.2 Hero Section (`components/sections/HeroSection.tsx`)

**Visual:** Full-width, full-viewport-height image banner. Dark overlay gradient on left side. Text overlaid on image.

**Background Image:**
- Use Unsplash: `https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600` (modern interior room)
- `next/image` with `fill`, `object-cover`

**Overlay:** 
- Gradient from `rgba(0,0,0,0.35)` on left-center fading to transparent right

**Text Content (centered-left, vertically centered):**
- Subtext (optional small label above): none visible in mockup
- Headline: `"The Art of Modern Interior Living"` 
  - Font: Cormorant Garamond, ~52–64px, font-weight 400 (elegant, not bold), white, line-height tight
  - Max-width: ~420px

**Carousel Controls:**
- Left arrow `‹` and Right arrow `›` — circle buttons, semi-transparent white, positioned on far left and right edges, vertically centered
- Use `lucide-react`: `ChevronLeft`, `ChevronRight`
- State: implement as static (no actual carousel logic needed unless specified)

**Dimensions:** `min-h-screen` or `h-[85vh]`

---

### 5.3 Feature Bar (`components/sections/FeatureBar.tsx`)

**Visual:** Full-width black background strip. 4 items in a row, evenly spaced, white text and icons.

**Items (left to right):**
1. Icon: truck/shipping → Text: `Free Shipping Over $50`
2. Icon: shield/check → Text: `Quality Assurance`
3. Icon: box/return → Text: `Return within 14 days`
4. Icon: headphones/chat → Text: `Support 24/7`

**Layout:** `flex justify-around items-center`, `py-5 px-8`, `bg-[#0F0F0F]`

**Item structure:** Icon left + text right, `flex items-center gap-3`

**Font:** DM Sans, 13–14px, white

**Icons:** Use lucide-react: `Truck`, `ShieldCheck`, `RotateCcw`, `MessageCircle`

---

### 5.4 Category Grid (`components/sections/CategoryGrid.tsx`)

**Visual:** Horizontal scrollable row of large image cards with category name + item count overlaid at bottom-left. No section title — cards go edge-to-edge.

**Layout:** 
- Outer: `flex gap-3 overflow-x-auto` (no scrollbar visible — `scrollbar-hide`)
- Each card: fixed width ~`w-56 md:w-64`, height `h-72 md:h-80`, `flex-shrink-0`
- First card slightly visible from left edge, last card partially cut off on right (signals scroll)

**Categories (4 visible + 1 partial):**
1. **Bathroom** — 6 items — image: dark bathroom interior
2. **Chair** — 7 items — image: minimalist black chair on gray
3. **Decor** — 17 items — image: cozy pillows/sofa
4. **Lamp** — 3 items — image: pendant lamp

**Unsplash images per card:**
1. `https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400` (bathroom)
2. `https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400` (chair)
3. `https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400` (sofa/decor)
4. `https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400` (lamp)

**Card component (`CategoryCard.tsx`):**
- `rounded-2xl overflow-hidden relative cursor-pointer`
- Image fills card via `next/image fill object-cover`
- Overlay: gradient bottom → `rgba(0,0,0,0.5)` 
- Bottom-left text: Category name (DM Sans, white, 15px, font-medium) + item count (DM Sans, 11px, muted white)
- Hover: slight scale `hover:scale-[1.02] transition-transform duration-300`

---

### 5.5 Editorial Promo Section (`components/sections/EditorialPromo.tsx`)

**Visual:** Two-column layout. Left: text content. Right: large image.

**Layout:** `grid grid-cols-1 md:grid-cols-2 gap-12 items-center`, `py-20 px-8 max-w-6xl mx-auto`

**Left Column (text):**
- Eyebrow label: `ENLIGHTEN YOUR HOME` — DM Sans, 11px, tracking-widest, muted gray (`#6B6B6B`)
- Headline: `"Luminous Living: Innovative Lighting Designs"` — Cormorant Garamond, ~40px, font-weight 600, black, line-height 1.15
- Body copy: `"Most of the style's furniture has a touch of modern European furniture with a simple design to create harmony with the dark interior design..."` — DM Sans, 14px, muted gray, max-width 340px
- CTA Button: `Shop Now` — black filled pill button, `bg-black text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-gray-800 transition`

**Right Column (image):**
- Image: `https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700` (living room with sofa)
- `rounded-2xl overflow-hidden`, aspect ratio ~4:3 or fixed height `h-80 md:h-96`
- `next/image` with `fill object-cover`

---

### 5.6 Bestseller Grid (`components/sections/BestsellerGrid.tsx`)

**Visual:** Dark section (black/near-black bg). Section header row + 4 product cards.

**Section Background:** `bg-[#0F0F0F]`, `py-16 px-8`

**Header Row:**
- Left: Title `Bestseller` (Cormorant Garamond, 32px, white) + subtitle `Experience the best products at our store!` (DM Sans, 13px, muted gray)
- Right: `View All` button — outlined pill, white border, white text, `rounded-full px-5 py-2 text-sm border border-white text-white hover:bg-white hover:text-black transition`

**Product Cards Grid:** `grid grid-cols-2 md:grid-cols-4 gap-4 mt-8`

**Product Card (`ProductCard.tsx`) — 4 products:**

| # | Name | Price | Badge | Image hint |
|---|---|---|---|---|
| 1 | Lounge Chair | $299 | `-11%` (red) | wooden frame chair |
| 2 | Accent Chair | $459 | none | green velvet chair |
| 3 | Round Table | $189 | `Out of stock` (gray) | round glass table |
| 4 | Elephant Stool | $379 | none | sculptural black stool |

**Card structure:**
- Background: `bg-[#1A1A1A]` or `bg-[#F5F5F0]` (light cards on dark bg — reference image shows LIGHT cards)
- Actually: cards have **light/cream background** on the dark section — use `bg-[#F0EDE8]` 
- `rounded-2xl p-4`, `relative overflow-hidden`
- **Badge** (top-left, absolute): pill shape, `rounded-full px-2.5 py-1 text-xs font-medium`
  - Sale: `bg-[#E53E3E] text-white`
  - Out of stock: `bg-[#4A4A4A] text-white`
- **Product image area:** centered, height ~`h-40`, `relative` — use next/image
- **Product name:** DM Sans, 14px, `#1A1A1A`, font-medium, `mt-3`
- **Price:** DM Sans, 15px, font-semibold, `#1A1A1A`
- **Add to cart / wishlist:** not visible in mockup for now — omit or add subtle icon on hover

**Unsplash images:**
1. `https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300` (lounge chair)
2. `https://images.unsplash.com/photo-1586158291800-2665f07bba79?w=300` (green chair)
3. `https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=300` (round table)
4. `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300` (sculptural stool)

---

## 6. Page Assembly (`app/page.tsx`)

```tsx
import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import FeatureBar from '@/components/sections/FeatureBar'
import CategoryGrid from '@/components/sections/CategoryGrid'
import EditorialPromo from '@/components/sections/EditorialPromo'
import BestsellerGrid from '@/components/sections/BestsellerGrid'

export default function HomePage() {
  return (
    <main className="bg-[#FAFAF8]">
      <Navbar />
      <HeroSection />
      <FeatureBar />
      <CategoryGrid />
      <EditorialPromo />
      <BestsellerGrid />
    </main>
  )
}
```

---

## 7. Root Layout (`app/layout.tsx`)

```tsx
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-display',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata = {
  title: 'DARION — The Art of Modern Interior Living',
  description: 'Premium furniture for modern living spaces.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
```

---

## 8. Tailwind Config (`tailwind.config.ts`)

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        sand: '#C8B89A',
        cream: '#FAFAF8',
        charcoal: '#0F0F0F',
      },
    },
  },
  plugins: [
    require('tailwind-scrollbar-hide'), // for category grid
  ],
}

export default config
```

---

## 9. Global CSS (`app/globals.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: 'Cormorant Garamond', serif;
  --font-body: 'DM Sans', sans-serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #FAFAF8;
  color: #1A1A1A;
  font-family: var(--font-body);
}
```

---

## 10. Dependencies (`package.json` additions)

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "lucide-react": "^0.383.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/react": "^18.3.0",
    "@types/node": "^20.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "tailwind-scrollbar-hide": "^1.1.7"
  }
}
```

---

## 11. Responsiveness Rules

| Breakpoint | Behavior |
|---|---|
| Mobile (`< 768px`) | Navbar collapses to logo + hamburger; Hero text smaller (36px); Category grid scrolls horizontally; Editorial stacks vertically; Bestseller 2-col grid |
| Tablet (`768px–1024px`) | Full navbar; Editorial side-by-side; Bestseller 4-col |
| Desktop (`> 1024px`) | Full layout as described above |

---

## 12. Interactions & Animations

| Element | Interaction |
|---|---|
| Navbar | Scrolled state: add stronger shadow `shadow-lg` after 50px scroll |
| Category cards | Hover: `scale(1.02)`, smooth `transition-transform 300ms` |
| Product cards | Hover: slight `translateY(-4px)` lift + shadow |
| CTA buttons | Hover: bg color shift, `transition 200ms` |
| Hero | Optional: fade-in text on mount using CSS animation `@keyframes fadeInUp` |

---

## 13. Accessibility

- All images must have descriptive `alt` text
- Navbar links must be `<a>` or Next.js `<Link>` elements
- Buttons must have accessible labels
- Color contrast: all text must pass WCAG AA on its background
- Use semantic HTML: `<nav>`, `<main>`, `<section>`, `<header>`, `<article>`

---

## 14. Out of Scope (Phase 1)

- Actual product pages or routing beyond `/`
- Working search, cart, wishlist functionality
- CMS or database integration
- Authentication / user accounts
- Dropdown menu content
- Checkout flow
- Blog pages
- Mobile hamburger menu drawer (can stub)

---

## 15. Deliverable Checklist

- [ ] Next.js 14 app scaffolded with App Router
- [ ] TypeScript configured
- [ ] Tailwind CSS with custom font variables
- [ ] Google Fonts loaded via `next/font`
- [ ] Floating Navbar component
- [ ] Hero section with overlay text + carousel arrows
- [ ] Black feature bar with 4 icons + labels
- [ ] Horizontal scrollable category card grid
- [ ] Editorial promo 2-column section
- [ ] Dark bestseller grid with 4 product cards + badges
- [ ] Fully responsive (mobile / tablet / desktop)
- [ ] Clean, production-ready component structure