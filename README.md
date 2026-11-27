# Supreme Chicken Farm

Two-sided web app: a smart poultry farm management dashboard and a client ordering portal.

This is a **frontend-only proof of concept** (React and Vite). There is no database or backend: farm data is seeded and sensor events are simulated in the browser.

## Features

- **Client portal** (`/`): home, about, order and order confirmation pages
- **Manager dashboard** (`/manager`): orders, houses, sensors, controls, alerts, feed, water, health, cameras, analytics, batches, records, finance and simulation pages
- Rule-based simulation that raises alerts and switches equipment from sensor values

The manager login is a demo PIN gate for presentations. It is not real authentication.

## Stack

React, React Router, Tailwind CSS v4, Recharts, Lucide icons, Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the address Vite prints. The manager area is at `/manager/login`.
