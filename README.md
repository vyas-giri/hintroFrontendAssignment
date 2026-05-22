# Hintro Frontend Assignment

React + Tailwind dashboard implementation for the Hintro mock API. Includes empty/data states, mobile layout, and a logout confirmation modal.

## Getting Started

### Prerequisites
- Node.js 18+

### Install
```bash
npm install
```

### Run
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## Configuration

The app uses the mock API and falls back to local mock data when the API is unreachable.

- `VITE_API_BASE_URL` (optional): defaults to `https://mock-backend-hintro.vercel.app`
- `x-user-id` header: toggled in the UI between `u1` and `u2`
- `limit` query: set using the limit control in the header

## Usage

- Open `/dashboard` after starting the dev server.
- Toggle `u1` (empty state) and `u2` (data state) using the user switch.
- Adjust the `limit` input to control the number of recent calls.
- Click `Log out` to open the modal (UI only).

## Deployment (Vercel)

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Live URL: 

## Tech Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Heroicons

## Conventions and Assumptions
- Colors are approximated from the provided Figma screenshots.
- Inter is used to match the design.
- Logout modal is a UI-only interaction (no auth logic).
- If any API request fails, local mock data is used for the affected section.

## Mock API Reference (condensed)

Base URL: `https://mock-backend-hintro.vercel.app`

Endpoints:
- `GET /api/auth/profile`
- `GET /api/auth/dashboard`
- `GET /api/call-sessions/stats`
- `GET /api/call-sessions?limit=N`

Headers:
- `x-user-id: u1 | u2`

Postman collection: see [postman-collection.json](postman-collection.json).
