# Propex.ng — Frontend

**Live Demo:** [https://propex-frontend-seven.vercel.app](https://propex-frontend-seven.vercel.app)

Web client for **Propex.ng**, a Nigerian real estate platform for discovering verified residential, commercial, and land listings, bookmarking properties, and connecting directly with listing agents.

## Features
- **Property Discovery & Search:** Browse listings by category (`Rent` / `Sale`) and structure (`Duplex`, `Apartment`, `Bungalow`, `Land`, `Commercial`).
- **Property Showcase & Lightbox:** Multi-photo gallery grid with fullscreen modal viewer, keyboard navigation, and direct **Call** and **WhatsApp** outreach.
- **Portfolio Management:** Authenticated agents and owners can create, edit, and delete their own listings.
- **Saved Listings:** Bookmark properties across devices with Redux and backend synchronization.
- **Authentication:** JWT-based sign-up, login, protected routes, and password recovery.

## Tech Stack
- **Framework:** React, React Router
- **State Management:** Redux (`redux-thunk`)
- **UI & Styling:** Material-UI (`@mui/material`)
- **HTTP Client:** Axios
- **Deployment:** Vercel

## Local Setup
```bash
npm install
npm start
