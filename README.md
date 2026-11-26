# LogiCraft frontend

A responsive logistics operations frontend built with React 18, Vite, React Router, TanStack Query, Axios, React Hook Form, Zod, Lucide and Recharts.

## Run locally

```bash
cd Frontend
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to the Django REST API root. The supplied default points to `http://localhost:8000/api/v1`, matching the versioned API map in the project plan. Configure the optional map token with `VITE_MAP_API_KEY`. The app is served on port 5173.

## API and authentication

All HTTP requests go through the shared Axios client in `src/services/api.js`. It reads the base URL from Vite environment variables, attaches the Simple JWT access token, refreshes expired credentials, and normalizes API errors. Authentication supports login, registration, profile loading, logout and role-aware navigation. The access/refresh pair is held in session storage; the backend remains responsible for authoritative authorization and data access. The project plan's authentication section lists some paths under `/api/auth/`, while its final map uses `/api/v1/auth/`; set the base URL and align the backend paths if that branch differs.

A clearly labelled read-only preview provides realistic sample content when no credentials are available. No API writes are made in preview mode. Where the plan does not define an endpoint (such as route creation), the UI explains the limitation instead of pretending the write succeeded.

## Included operations

- Operations dashboard, shipments list/detail, tracking lookup and shipment assignment/status progression
- Fleet and driver management, vehicle-driver assignment, maintenance logging
- Warehouse and inventory views with recorded stock-movement form
- Route/schedule board, analytics, notifications, settings, login and registration

The app uses inline JavaScript styles and JSX-embedded responsive rules; it does not use Tailwind classes or external CSS stylesheets. Charts and vendor code are separated into production chunks. The site photography is optimized and served locally: the warehouse image is by Ruchindra Gunasekara ([Unsplash](https://unsplash.com/photos/large-warhause-GK8x_XCcDZg)); the harbor truck and port-crane photos are from [Unsplash](https://unsplash.com/photos/a-truck-carrying-a-large-shipping-container-at-a-port-9unRFufhNUw) and [Haris Illahi on Unsplash](https://unsplash.com/photos/container-ship-loading-with-cranes-and-forklift-at-port-Dzh-udFZXrA).

## Checks

```bash
npm run build
npm audit --audit-level=moderate
```
