# 🗄️ Shelfspace — Developer Resource Management Workspace

<div align="center">

> **Your central hub for everything you build with.**  
> Bring all your essential developer tools, GitHub repositories, UI components, code snippets, and useful references together. Organize the resources you discover, keep them within reach, and easily find what you need for your next idea or project.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-PostgreSQL-C5F74F?logo=drizzle&logoColor=black)](https://orm.drizzle.team/)
[![Neon Database](https://img.shields.io/badge/Neon-Serverless_Postgres-00E599?logo=postgresql&logoColor=white)](https://neon.tech/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

---

## 📸 Preview

<div align="center">
  <img src="./assets/screenshots/hero-preview.png" alt="Shelfspace - Central Hub for Developer Resources" width="880" style="border-radius: 12px; box-shadow: 0 8px 30px rgba(0,0,0,0.3);" />
</div>

---

## 💡 About Shelfspace

Every developer bookmarks hundreds of valuable links across Twitter, Reddit, GitHub stars, and browser bookmarks—only to lose track of them when actually building software.

**Shelfspace** solves this friction by providing a fast, focused, and intelligent workspace designed specifically for engineering workflows:
- **Intelligent URL Extraction:** Paste any documentation page, GitHub repo, npm library, UI kit, or article. Shelfspace auto-fetches OpenGraph metadata, favicons, site titles, descriptions, and previews.
- **Smart Classification Engine:** Analyzes URLs, hostnames, page meta, and content to automatically categorize items (e.g., `github-repo`, `ui-component`, `documentation`, `tool`, `article`, `color-palette`, `cheatsheet`) and suggest context-aware tags.
- **Project & Collection Bindings:** Connect resources directly to specific software projects you are actively building, or group them into curated thematic collections.
- **Lightning-Fast Global Search (Cmd+K / Ctrl+K):** Instantly filter by keywords, tags, resource types, categories, or projects with instant keyboard shortcuts.
- **Dual-Token & Cross-Origin Auth:** Production-ready authentication built with HTTP-only cookies and Bearer token fallback to ensure seamless sessions across Vercel custom domains and third-party cookie restrictions.
- **Automated Soft-Delete & Trash Retention:** Move unused items to Trash with 30-day auto-purge maintenance powered by secure Vercel Cron.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔍 **Command Palette (`Ctrl+K` / `Cmd+K`)** | Global quick-search across all saved titles, URLs, tags, and notes with keyboard navigation. |
| ⚡ **One-Click Quick Add Drawer** | Instantly ingest resources from any page in the app without interrupting your workflow. |
| 🏷️ **Multi-Dimensional Tagging** | Organize by language, framework, type, status, or custom user tags with color coding. |
| 📁 **Projects & Workspaces** | Associate tools and libraries with real-world development projects to see your active tech stack in one view. |
| 📚 **Curated Collections & Categories** | Build collections (e.g., "Design Systems", "AI Tools", "DevOps Starter Pack") with custom color branding. |
| ⭐ **Favourites & Recents** | Quick-access dedicated views for frequently utilized documentation and newly bookmarked tools. |
| 🛡️ **SSRF-Protected URL Scraper** | Safe fetching with DNS pre-resolution that blocks access to internal metadata, loopback (`127.0.0.1`), and private subnets (`RFC1918`). |
| 🗑️ **30-Day Trash & Auto-Cleanup** | Soft-delete protection with one-click restore and automated midnight maintenance via Vercel Cron. |
| 📱 **Responsive Dark-First UI** | Designed with modern dark aesthetic, smooth micro-interactions, Lucide & Flaticon icons, and mobile drawer layouts. |

---

## 🛠 Tech Stack

### Frontend
- **Framework & Language:** React 19 + TypeScript
- **Build Tooling:** Vite 8 + `@tailwindcss/vite` (Tailwind CSS v4)
- **Routing:** React Router v7 (protected authentication routes, nested layouts, client-side SPA routing)
- **State & Data Fetching:** TanStack Query v5 (React Query) for optimistic updates, caching, and background refetching
- **HTTP Client:** Axios with centralized interceptors, automatic 401 token refresh, and dual cookie/Bearer token fallback
- **Icons & Styling:** Lucide React, Flaticon UIcons, Tailwind CSS v4, `clsx` & `tailwind-merge`

### Backend
- **Runtime & Server:** Node.js + Express 4.x + TypeScript
- **Deployment Targets:** Vercel Serverless Functions (`api/index.ts` handler) & Local Node HTTP Server (`src/server.ts`)
- **Database & ORM:** [Neon Serverless PostgreSQL](https://neon.tech) (connection pooled) with **Drizzle ORM** & Drizzle Kit
- **Authentication & Security:** 
  - Dual-layer JWT access (15 min) & refresh token rotation (7 days)
  - `HttpOnly`, `SameSite=None`, `Secure=true` cookie support + in-memory Bearer token fallback
  - SSRF protection via DNS pre-lookup (`backend/src/utils/ssrf.ts`)
  - Helmet security headers, CORS origin allowlisting, Express Rate Limiter, and trust-proxy handling
- **Metadata & Scraping:** Cheerio + Safe Fetch for OpenGraph, Twitter Cards, favicons, and metadata extraction
- **Validation:** Zod request schema validation middleware
- **Scheduled Maintenance:** Vercel Cron (`0 0 * * *`) protected by `CRON_SECRET` authorization
- **Testing:** Vitest + Supertest integration test suite

---

## 📁 Repository Structure

```text
shelfspace/
├── assets/
│   └── screenshots/
│       └── hero-preview.png     # Application preview showcase
│
├── backend/
│   ├── api/
│   │   └── index.ts             # Vercel Serverless Function entry point
│   ├── src/
│   │   ├── config/              # Database connection, env loader & configuration
│   │   ├── db/                  # Drizzle ORM schema, migrations, connection pool
│   │   ├── middleware/          # Auth guards, validation, rate limiting, error handlers
│   │   ├── modules/
│   │   │   ├── auth/            # Auth controller, service, session rotation
│   │   │   ├── collections/     # Collections & category organization
│   │   │   ├── cron/            # Vercel Cron maintenance routes & secret guard
│   │   │   ├── projects/        # Project management & resource association
│   │   │   ├── resources/       # CRUD, metadata extraction, classification engine
│   │   │   └── search/          # Search & multi-filter service
│   │   ├── scripts/             # Database seed & test data utilities
│   │   ├── tests/               # Vitest integration test suite (22 tests)
│   │   ├── utils/               # SSRF validation, logger, response formatters
│   │   ├── app.ts               # Shared Express application setup
│   │   └── server.ts            # Local development HTTP server
│   ├── drizzle.config.ts        # Drizzle Kit configuration
│   ├── vercel.json              # Vercel Function rewrites & cron configuration
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/                  # Favicons, SVGs, and _redirects for SPA routing
│   ├── src/
│   │   ├── api/                 # Axios client with transparent 401 token refresh
│   │   ├── components/
│   │   │   ├── collections/     # Create & edit collection modals
│   │   │   ├── landing/         # Landing hero, features, FAQ, product tour
│   │   │   ├── layout/          # AppLayout, responsive sidebar drawer, top search header
│   │   │   ├── projects/        # Project cards & creation modals
│   │   │   ├── resources/       # Resource cards, QuickAddDrawer, ResourceModal
│   │   │   ├── search/          # Command palette (Ctrl+K / Cmd+K)
│   │   │   └── ui/              # Alert, Button, Dialog, Input, Flaticon, LoadingState
│   │   ├── context/             # AuthContext, NotificationContext
│   │   ├── lib/                 # Resource types, clsx/tailwind-merge utility
│   │   ├── pages/               # Auth, Dashboard, Library, Projects, Collections, Trash, Settings
│   │   ├── types/               # TypeScript interfaces
│   │   ├── App.tsx              # Router configuration & route guards
│   │   └── main.tsx             # Application mount point
│   ├── vercel.json              # Vercel SPA rewrite configuration
│   ├── package.json
│   └── vite.config.ts
│
├── .env.example                 # Root environment reference
├── package.json                 # Monorepo workspace scripts
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18.x or v20.x recommended)
- **npm** (v9.x or higher)
- A **Neon PostgreSQL** database instance (or local PostgreSQL)

### 2. Clone & Install

```bash
git clone https://github.com/saurabhhdev/shelfSpace.git
cd shelfSpace

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install

# Return to root directory
cd ..
```

---

### 3. Environment Variables Configuration

Create `.env` files in both the `backend/` and `frontend/` folders.

#### Backend (`backend/.env`):
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@ep-sample-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require
JWT_ACCESS_SECRET=shelfspace_dev_access_secret_super_secure_key_12345
JWT_REFRESH_SECRET=shelfspace_dev_refresh_secret_super_secure_key_67890
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
FRONTEND_URL=http://localhost:5173
COOKIE_DOMAIN=
COOKIE_SAME_SITE=lax
COOKIE_SECURE=false
CRON_SECRET=local_cron_maintenance_secret
```

#### Frontend (`frontend/.env`):
```env
VITE_API_URL=/api
```
*(In development, Vite proxies `/api` requests to `http://localhost:5000`).*

---

### 4. Database Setup & Seeding

Push the schema migrations to your Neon database via Drizzle Kit:

```bash
cd backend
npm run db:push
```

Seed initial developer resources and a ready-to-test demo account:

```bash
npm run seed
```

**Pre-seeded Demo Credentials:**
- **Email:** `demo@shelfspace.dev`
- **Password:** `Password123!`

---

### 5. Running in Development Mode

You can run both services concurrently using the workspace scripts from the root directory:

```bash
# Terminal 1 — Backend API (runs on http://localhost:5000)
npm run dev:backend

# Terminal 2 — Frontend App (runs on http://localhost:5173)
npm run dev:frontend
```

Now open your browser and navigate to **`http://localhost:5173`**.

---

## ☁️ Production Deployment Architecture

Shelfspace is built to deploy seamlessly on **Vercel** + **Neon Serverless PostgreSQL** using a split-project architecture from the same repository:

```
[User Browser]
      │
      ▼
┌─────────────────────────────────┐
│   Frontend Vercel Project       │
│   https://shelfspace.vercel.app │
│   (Vite + React 19 SPA)         │
└────────────────┬────────────────┘
                 │ Cross-Origin HTTPS
                 │ (withCredentials + Dual-Layer Bearer Token)
                 ▼
┌─────────────────────────────────────┐
│   Backend Vercel Project            │
│   https://shelfspace-api.vercel.app │
│   (Express Vercel Function)         │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│   Neon PostgreSQL Database          │
│   (Serverless Connection Pooler)    │
└─────────────────────────────────────┘
```

### Vercel Backend Project Configuration (`shelfspace-api`)
- **Root Directory:** `backend`
- **Framework Preset:** `Other`
- **Build Command:** `npm run build`
- **Environment Variables:**
  - `NODE_ENV`: `production`
  - `DATABASE_URL`: `postgresql://...-pooler...neon.tech/neondb?sslmode=require`
  - `PG_MAX_POOL`: `5`
  - `JWT_ACCESS_SECRET`: `<generated-secure-string>`
  - `JWT_REFRESH_SECRET`: `<generated-secure-string>`
  - `FRONTEND_URL`: `https://shelfspace.vercel.app`
  - `COOKIE_SAME_SITE`: `none`
  - `COOKIE_SECURE`: `true`
  - `CRON_SECRET`: `<generated-secure-string>`

### Vercel Frontend Project Configuration (`shelfspace`)
- **Root Directory:** `frontend`
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL`: `https://shelfspace-api.vercel.app/api`

---

## 🔒 Security & Reliability Highlights

1. **SSRF Hardening (`backend/src/utils/ssrf.ts`):**  
   Metadata scraping strictly verifies target hostnames via DNS resolution prior to connecting, dropping requests bound for localhost (`127.0.0.0/8`), private networks (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local metadata addresses (`169.254.169.254`), and cloud instance metadata.
2. **Dual-Layer Cross-Origin Auth:**  
   Combines `SameSite=None; Secure; HttpOnly` cookies with an automatic Bearer token client-side cache so authentication remains 100% resilient across Safari ITP, Firefox Enhanced Tracking Protection, and separated subdomain hosting.
3. **Session Revocation Tracking:**  
   Every session stores `userAgent`, `ipAddress`, and `lastActiveAt`. Revoking individual sessions or logging out everywhere immediately invalidates active sessions.
4. **Tenant Isolation:**  
   All SQL queries in Drizzle enforce ownership matching against `req.user.id`.
5. **Automated Trash Lifecycle:**  
   Resources deleted by users are held in a soft-deleted status (`trashed_at`) for 30 days. Daily Vercel Cron jobs trigger `/api/cron/cleanup-trash` to permanently prune expired entries.

---

## 🧪 Testing & Verification

Run the automated integration test suite against Neon Postgres:

```bash
# Run Vitest integration test suite (22 tests)
npm --prefix backend test
```

Run production builds:

```bash
# Typecheck & build backend
npm --prefix backend run build

# Typecheck & build frontend bundle
npm --prefix frontend run build
```

---

## 📜 License

This project is open-source and licensed under the [MIT License](LICENSE).
