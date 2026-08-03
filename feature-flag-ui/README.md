# feature-flag-ui

Single-page Angular app that fetches and displays feature flag data from:

- `GET http://localhost:9010/product/spring/feature-toggle-client/getFeature/{flag_key}`

**Example:**
- `GET http://localhost:9010/product/spring/feature-toggle-client/getFeature/identity_provider_4`

## Prerequisites

- Node.js 20+
- npm 10+
- Backend service running on port `9010`

## Run

```bash
cd /Users/213616/D/repo/bitbucket/feature-flag-ui
npm install
npm start
```

Then open `http://localhost:4200`.

## Notes

- The app calls `/product/spring/feature-toggle-client/getFeature/{flag_key}` with a configurable flag key (default: `identity_provider_4`).
- The flag key can be changed directly in the UI input field to query any feature flag.
- `src/proxy.conf.json` proxies `/product` to `http://localhost:9010` to avoid CORS issues in local development.
- The `x-session-token` header is automatically attached from `environment.ts`.
