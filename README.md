# Inventorys

Inventorys is a simple inventory app for organizing items in containers across locations such as a home, warehouse, or garage. Track item quantities, descriptions, barcodes, and expiration dates, and mark containers as favorites.

## Getting started

The app project is in the `inventorys` directory.

```sh
cd inventorys
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — type-check and create a production build
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build

## Data

The app currently uses sample inventory data and keeps inventory changes in browser memory. There is no database yet, so inventory changes reset when the page is refreshed. Settings preferences such as language and automatic updates are stored in the browser.

## Flagsmith

Flagsmith is initialized with the client-side environment key for future feature-flag use. Feature flags do not currently change front-end behavior. The Automatic updates switch is a local browser preference.

Copy `inventorys/.env.example` to `inventorys/.env.local` and set `VITE_FLAGSMITH_ENVIRONMENT_KEY` to the client-side environment key from Flagsmith. The API URL defaults to `http://100.122.74.71:38764/api/v1/` and can be overridden with `VITE_FLAGSMITH_API_URL`. The environment key is intended for client-side use; do not use a server/admin key.
