# customer-ui

Single-page Angular app that fetches and displays customer data from:

- `GET http://localhost:4041/api/v1/customers`

## Prerequisites

- Node.js 20+
- npm 10+
- Backend service running on port `4041`

## Run

```bash
cd /Users/213616/D/repo/git/boot-ms/customer-ui
npm install
npm start
```

Then open `http://localhost:4200`.

## Notes

- The app calls `/api/v1/customers`.
- `src/proxy.conf.json` proxies `/api` to `http://localhost:4041` to avoid CORS issues in local development.

