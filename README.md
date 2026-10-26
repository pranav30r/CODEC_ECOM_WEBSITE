# CODEC_ECOM_WEBSITE - Pranav Electronics

A full-stack e-commerce mini-project built with Next.js 15, React 19, TypeScript, Tailwind CSS, Prisma ORM, and an Omnipay-standardized multi-gateway payment architecture.

## 🚀 Features

- **Product Showcase & Catalog**: Real-time keyword search, category filters, price range filter, and sorting.
- **Shopping Cart & Checkout**: Slide-out cart drawer, persistent local storage, and quantity controls.
- **Payment Processing (Omnipay Architecture)**:
  - Omnipay Card Gateway (interactive card details input)
  - Omnipay UPI Gateway (VPA verification)
  - Omnipay Stripe Gateway (hosted checkout session with test fallback)
- **User Authentication**: Secure bcrypt password hashing with JWT cookie sessions.
- **Store Operations & Inventory Hub**: Admin dashboard with real-time stock alerts, inline price/inventory editing, product listing modal, and order fulfillment status updates.

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS, Lucide Icons
- **Backend**: Next.js Route Handlers (Node.js runtime)
- **Database & ORM**: SQLite with Prisma Client
- **Payment Gateway**: Omnipay unified gateway architecture (Stripe + Manual/UPI)
- **Auth**: Jose (JWT) & Bcryptjs

## 🏁 Getting Started

### 1. Installation

```bash
git clone https://github.com/pranav30r/CODEC_ECOM_WEBSITE.git
cd CODEC_ECOM_WEBSITE
npm install
```

### 2. Database Setup & Seed

```bash
npx prisma db push
node prisma/seed.js
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## 🔑 Demo Credentials

- **Admin Account**: `admin@codec.com` / `admin123` (Access `/admin`)
- **Customer Account**: `alex@codec.com` / `user123`
