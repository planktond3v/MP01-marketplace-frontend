# Marketplace Frontend

Customer storefront + admin panel for a simplified marketplace, built with **Vue 3 + Vite + Pinia + Vue Router + TailwindCSS** and consuming the [marketplace-backend](../marketplace-backend) REST API.

## Features

### Customer
- Product catalog with search & pagination
- Product detail page
- Add to cart / cart management (persisted in `localStorage`)
- Checkout
- **QRIS payment page** (simulated) + payment success page
- Order history

### Admin
- Login (JWT)
- Dashboard with KPIs (products, orders, revenue, pending)
- Product management (CRUD via modal form)
- Order management + status updates

## Tech Stack

| Concern          | Choice          |
|------------------|-----------------|
| Framework        | Vue 3 (`<script setup>`) |
| Build tool       | Vite 5          |
| State management | Pinia           |
| Routing          | Vue Router 4    |
| HTTP             | Axios           |
| Styling          | TailwindCSS 3   |
| Testing          | Vitest + Vue Test Utils |

## Project Structure

```
src/
├── assets/         # global Tailwind styles
├── components/     # reusable UI (ProductCard, SearchBar, StatusBadge, …)
├── composables/    # useToast, useFormat
├── layouts/        # CustomerLayout, AdminLayout
├── pages/          # route views (customer + admin/)
├── router/         # routes + auth guards
├── services/       # axios instance + API modules
├── stores/         # Pinia stores (auth, cart, product, order)
├── utils/          # formatters + constants
├── tests/          # Vitest specs
├── App.vue
└── main.js
```

## Getting Started

### Prerequisites
- Node 20+

### Setup

```bash
cp .env.example .env     # set VITE_API_BASE_URL (defaults to /api via dev proxy)
npm install
npm run dev              # http://localhost:5173
```

The dev server proxies `/api` to `http://localhost:8080` (configurable via
`VITE_PROXY_TARGET`). Start the backend first, or run everything with Docker
Compose from the application root.

### Demo accounts (seeded by the backend)

| Role     | Email                        | Password     |
|----------|------------------------------|--------------|
| Admin    | admin@marketplace.local      | Admin123!    |
| Customer | customer1@marketplace.local  | Customer123! |
| Customer | customer2@marketplace.local  | Customer123! |

Admin login is at `/admin/login`.

## Scripts

| Command            | Description                          |
|--------------------|--------------------------------------|
| `npm run dev`      | Start dev server                     |
| `npm run build`    | Production build to `dist/`          |
| `npm run preview`  | Preview the production build         |
| `npm run lint`     | ESLint                               |
| `npm run test`     | Run unit/component tests             |
| `npm run coverage` | Tests + coverage (`coverage/`)       |

## Testing

```bash
npm run test       # all specs
npm run coverage   # generates coverage/lcov.info + HTML (>80%)
```

Tested layers (per the requirements): **components, stores, services** plus
composables and utils. Current coverage: **~97%** statements.

| Area        | Specs                                         |
|-------------|-----------------------------------------------|
| Services    | axios instance + auth/product/order modules   |
| Stores      | auth, cart, product, order (mocked services)  |
| Components  | ProductCard, SearchBar, StatusBadge, …        |
| Composables | useToast                                       |
| Utils       | currency/date/truncate formatters             |

## Environment Variables

| Key                  | Default | Description                          |
|----------------------|---------|--------------------------------------|
| `VITE_API_BASE_URL`  | `/api`  | Backend API base URL                 |
| `VITE_PROXY_TARGET`  | `http://localhost:8080` | Dev-proxy target (dev only) |

## Docker

```bash
make docker-build
make docker-run     # serves on http://localhost:8081
```

The image is a multi-stage build (Node → Nginx). Nginx serves the SPA and
proxies `/api` to the `backend` service (see root `docker-compose.yml`).

## CI/CD

`.github/workflows/frontend-ci.yml` runs: checkout → setup node → install →
lint → test → coverage → build, then an optional SonarQube scan.
# MP01-marketplace-frontend
