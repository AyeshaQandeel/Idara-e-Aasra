# ادارۂ آسرا — Idaaray-e-Aasra

A bilingual (**English + اردو**) donation and charity portal that connects donors with families and community partners. Donors can create a profile, list household items with photos, schedule pickups, and track every donation from submission to distribution.

## Features

- **Bilingual Interface (English + اردو):** Clean, accessible layout with RTL Urdu typography alongside English UI copy.
- **Donor Profile & Session Sync:** Multi-user donor profiles stored in SQLite (`donors` table keyed by email), synced with `localStorage` (`aasra_user`) across sign-in, sign-out, and dashboard navigation.
- **Multi-Step Donation Flow (`/dashboard/give`):**
  - Step 1: Item details (title, category, condition, quantity, description, and optional photo upload with live preview).
  - Step 2: Pickup scheduling (date, time window, address, area, city, province, postal code, and contact number).
  - Step 3: Review and confirmation before saving to the database.
- **Photo Uploads (`/api/upload`):** Validates and saves uploaded item images to `public/uploads/` and stores the file path in SQLite.
- **Donation Tracking & Timeline:** Each donation receives a unique tracking ID (`IA-YYYY-XXXXXX`) with a step-by-step status timeline (`Scheduled` → `Collected` → `Distributed`).
- **SQLite Persistence (`node:sqlite`):** Lightweight, zero-external-server storage in `data/aasra.db` with automatic table creation and safe schema migrations.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** `lucide-react`
- **Database:** SQLite via built-in `node:sqlite` (`DatabaseSync`)

## Project Structure

```text
src/
├── app/
│   ├── (auth)/
│   │   └── sign-in/page.tsx          # Email & Google dev-mode sign-in with profile sync
│   ├── (portal)/dashboard/
│   │   ├── layout.tsx                # Sidebar navigation, top bar, donor name sync
│   │   ├── give/page.tsx             # 3-step donation & photo upload form
│   │   ├── donations/                # Donation list & detail pages
│   │   └── profile/                  # Donor profile & settings
│   └── api/
│       ├── donations/route.ts        # GET (by donorEmail) & POST donations
│       ├── profile/route.ts          # GET (by email) & PUT upsert donor profile
│       └── upload/route.ts           # POST image upload to public/uploads/
└── lib/
    ├── db.ts                         # SQLite initialization & safe migrations
    └── portalData.ts                 # Types & client API helpers