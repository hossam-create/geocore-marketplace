# GeoCore Marketplace

  GCC Region Marketplace Platform — Classifieds, Live Auctions, Crowdshipping, Wallet, Messaging.

  ## Tech Stack

  | Layer | Technology |
  |-------|-----------|
  | Web Frontend | Next.js 15 (App Router, SSR) |
  | Mobile | Expo + React Native |
  | Admin Panel | Next.js 15 |
  | API | Node.js + Express + TypeScript |
  | Database | PostgreSQL + Prisma ORM |
  | Cache | Redis |
  | Storage | Cloudflare R2 |
  | Auth | JWT + Refresh Tokens |

  ## Project Structure

  ```
  geocore-marketplace/
  ├── packages/
  │   ├── database/          # Prisma schema + migrations
  │   └── types/             # Shared TypeScript types
  ├── services/
  │   └── api/               # REST API server
  └── apps/
      ├── web/               # Next.js 15 web app
      └── admin/             # Next.js 15 admin panel
  ```

  ## Features

  - **Marketplace**: Buy, sell, negotiate — all categories
  - **Live Auctions**: Real-time bidding with countdown timers
  - **Crowdshipping**: Request items from any country via travelers
  - **Wallet**: Escrow-protected payments, multi-currency
  - **Messaging**: Real-time chat between buyers and sellers
  - **Notifications**: Push, email, SMS alerts
  - **KYC**: Identity verification for trusted marketplace
  - **Multi-language**: Arabic + English (RTL support)
  - **Multi-currency**: AED, SAR, KWD, QAR, OMR, BHD

  ## GCC Countries Supported

  UAE 🇦🇪 · Saudi Arabia 🇸🇦 · Kuwait 🇰🇼 · Qatar 🇶🇦 · Bahrain 🇧🇭 · Oman 🇴🇲

  ## Getting Started

  ```bash
  # Install dependencies
  pnpm install

  # Setup environment
  cp .env.example .env

  # Setup database
  pnpm db:push

  # Start development
  pnpm dev
  ```
  