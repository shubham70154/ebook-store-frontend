# E-Book Store Frontend

A React and Vite frontend for browsing books, registering and logging in,
managing a cart, placing orders, and processing payments.

## Prerequisites

- Node.js 20.19+ (within the 20.x release line) or 22.12+, and npm.
- Git to clone the frontend repository.

## Frontend setup

Clone and install the frontend if needed:

```powershell
git clone the repo
Set-Location ebook-store-frontend
npm ci
```

Create a `.env.local` file in the frontend root:

```dotenv
VITE_API_BASE_URL=http://localhost:8080
```

Use the backend's origin without `/api`; the frontend API paths already include
that prefix. Restart the Vite server after changing environment variables.
Vite exposes `VITE_` variables to the browser: do not put passwords, API keys,
or other secrets in them. If `VITE_API_BASE_URL` is unset, requests use the
frontend's origin; this project does not configure a Vite API proxy.

Start the frontend:

```powershell
npm run dev
```

Open the address printed by Vite, normally `http://localhost:5173`. Keep the
backend running for API-dependent features.

## Build, preview, and checks

```powershell
npm run build    # Create a production build in dist
npm run preview  # Serve the production build locally
npm test         # Run the frontend tests
npm run lint     # Run ESLint
```

Set `VITE_API_BASE_URL` before building if the deployed frontend needs a
different backend address. The preview server still needs a running backend
and a backend CORS configuration that permits the preview origin.

## Form validation

Login requires a username containing at least one non-whitespace character and
a password. Registration also requires a valid email address and a password of
at least eight characters. Validation errors are shown next to the relevant
fields before submission. The server must also validate all submitted data;
client-side checks do not replace server-side validation.
