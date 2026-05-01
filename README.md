# Platform Web — One UI (Customer + Provider + Admin)

Web application for the service marketplace backend. Single app with **role-based** experience: **Customer** (browse, book, profile), **Provider** (dashboard, profile, availability, service areas), **Admin** (users, providers, bookings).

- **Stack:** React 18, TypeScript, Vite, Tailwind CSS, React Router.
- **Backend:** API Gateway at `http://localhost:8080` (see `platform-backend`).
- **Branding:** Configurable via `public/config.json` (company name, tagline, service labels).

## Setup

```bash
cd /home/faizan/dev/platform-web
npm install
```

## Run

```bash
npm run dev
```

Or run the helper script:

```bash
./scripts/run-web.sh
```

Open [http://localhost:3000](http://localhost:3000). Ensure the backend (gateway + services) is running at `http://localhost:8080`.

## End-to-end scenarios (manual QA)

UI-based walkthrough (labels, nav, buttons): [docs/E2E_SCENARIOS.md](docs/E2E_SCENARIOS.md).

## Config (branding)

Edit `public/config.json` to change:

- `companyName` — App title and header
- `tagline` — Home page tagline
- `serviceLabels` — Map category codes to display names (e.g. `"ELECTRICIAN": "Electrical"`)
- `supportEmail`, `termsUrl`, `privacyUrl` — Optional

## Environment

- `VITE_API_URL` — Backend API base URL (default: `http://localhost:8080`). Set in `.env` or `.env.local`.

## Build

```bash
npm run build
```

Output in `dist/`. Serve with any static host or `npm run preview`.

## Structure

- `src/api/` — API client (auth, refresh)
- `src/auth/` — Auth context, JWT, login/signup
- `src/config/` — Branding config loader and context
- `src/components/` — Layout, ProtectedRoute
- `src/pages/` — auth, customer, provider, admin pages
- `src/types/` — API and config types

Roles: **CUSTOMER**, **PROVIDER**, **ADMIN**. Nav and routes change by role. Add new features by adding pages and routes; reuse `api`, `useAuth`, and `useConfig`.
