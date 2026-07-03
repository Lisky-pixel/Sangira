# Sangira

**Verified food redistribution platform** — connecting verified surplus-food donors with trusted humanitarian organisations in Kigali, Rwanda, to reduce food waste and feed communities through a reliable, accountable redistribution chain.

**Live app:** [https://sangira.vercel.app](https://sangira.vercel.app)
**Repository:** [github.com/Lisky-pixel/Sangira](https://github.com/Lisky-pixel/Sangira)

## Table of contents

- [Description](#description)
  - [Key features](#key-features)
  - [Tech stack](#tech-stack)
- [Demo accounts](#demo-accounts)
- [Setup](#setup)
  - [Prerequisites](#prerequisites)
  - [1. Clone the repository](#1-clone-the-repository)
  - [2. Install dependencies](#2-install-dependencies)
  - [3. Configure environment variables](#3-configure-environment-variables)
  - [4. Set up the database](#4-set-up-the-database)
  - [5. Run the development servers](#5-run-the-development-servers)
  - [6. Production build (optional)](#6-production-build-optional)
  - [Useful scripts](#useful-scripts)
- [Designs](#designs)
- [Deployment](#deployment)
- [Video demo](#video-demo)

---

## Description

Sangira is a full-stack web application that coordinates surplus food redistribution between verified donors (hotels, caterers, supermarkets, event organisers) and verified recipient organisations (NGOs, shelters, orphanages) across Kigali.

The platform addresses three gaps identified in existing food-redistribution systems: the absence of organisational **verification**, the lack of reliable **notification infrastructure**, and the absence of **dual-party accountability** for completed transfers. Every organisation is verified by an administrator before it can transact, every food transfer is confirmed independently by both the donor and the recipient, and time-critical events are communicated by **email and in-app notifications**.

### Key features

| Area                  | Functionality                                                                                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Public**            | Marketing landing page with live platform statistics, sign-in, three-step registration (with Terms acceptance), password reset                                         |
| **Verification gate** | Document upload, admin review, approval/rejection with reasons, revoke & resubmit — no organisation transacts until verified                                           |
| **Donor portal**      | Dashboard, post surplus food, manage listings, review NGO requests, dual-confirmation pickup (PIN with QR reference), impact dashboard + PDF export                    |
| **NGO portal**        | Dashboard, browse & filter listings with map view and distance, request food, capacity management, dual-confirmation pickup with condition report                      |
| **Admin console**     | Overview with anomaly flags, verification queue with SLA tracking, user management (flag/suspend/revoke/restore), listings monitor, impact reports with CSV/PDF export |
| **Accountability**    | Read-only transfer receipt recording both confirmations and the recipient's condition report for every completed redistribution                                        |
| **Accounts**          | Role-specific profiles, settings, and notification preferences for all three roles                                                                                     |
| **Notifications**     | Real-time in-app notification panel (Socket.io) + email alerts for new listings, accepted requests, and transfer confirmations                                         |
| **Location**          | Address geocoding (Google), distance display, and an interactive Leaflet/OpenStreetMap map of listings                                                                 |

---

### Tech stack

| Layer        | Technologies                                                                                                         |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4, Shadcn-style UI (Radix + CVA), React Router 7, Axios, Recharts, Leaflet |
| **Backend**  | Node.js 18+, Express, Mongoose ODM, MongoDB Atlas, Socket.io, JWT authentication                                     |
| **Services** | Cloudinary (documents & food images), Brevo (email notifications), Google Geocoding API                              |
| **Hosting**  | Vercel (frontend), Render (backend), MongoDB Atlas (database)                                                        |

---

## Demo accounts

Use these accounts on the [live app](https://sangira.vercel.app) to explore each role.

| Role      | Email                    | Password       | Notes                           |
| --------- | ------------------------ | -------------- | ------------------------------- |
| **Donor** | `demo-donor@sangira.app` | `@Password123` | Verified donor — post & confirm |
| **NGO**   | `demo-ngo@sangira.app`   | `@Password123` | Verified NGO — browse, request  |
| **Admin** | `demo-admin@sangira.app` | `@Password123` | Admin console (staff sign-in)   |

> Admin accounts sign in via the regular sign-in page and are routed to the admin console automatically.

---

## Setup

### Prerequisites

| Requirement                                    | Notes                       |
| ---------------------------------------------- | --------------------------- |
| [Node.js](https://nodejs.org/) 18+             | 20 LTS recommended          |
| npm 9+                                         | Bundled with Node.js        |
| [MongoDB Atlas](https://www.mongodb.com/atlas) | Or a local MongoDB instance |
| [Git](https://git-scm.com/)                    | For cloning the repository  |

---

### 1. Clone the repository

```bash
git clone https://github.com/Lisky-pixel/Sangira.git
cd Sangira
```

### 2. Install dependencies

```bash
# Frontend
cd Frontend
npm install

# Backend
cd ../backend
npm install
```

### 3. Configure environment variables

**Backend** — copy the example file and fill in your values:

```bash
cp backend/.env.example backend/.env
```

| Variable                                                               | Description                                 |
| ---------------------------------------------------------------------- | ------------------------------------------- |
| `MONGODB_URI`                                                          | MongoDB Atlas connection string             |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`                              | Secrets for signing access & refresh tokens |
| `CSRF_SECRET`                                                          | Secret for CSRF protection                  |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary credentials for uploads          |
| `BREVO_API_KEY`, `EMAIL_FROM_ADDRESS`, `EMAIL_FROM_NAME`               | Brevo email service                         |
| `GEOCODER`, `GOOGLE_MAPS_API_KEY`                                      | Geocoding provider (`google`) + API key     |
| `CLIENT_URL`                                                           | Frontend origin(s) for CORS + Socket.io     |
| `COOKIE_SECURE`, `COOKIE_SAMESITE`                                     | `true` / `none` for cross-domain production |
| `PORT`                                                                 | API port (default `5001`)                   |

**Frontend** — set the API URL:

```bash
cp Frontend/.env.example Frontend/.env
```

| Variable       | Description          | Default                 |
| -------------- | -------------------- | ----------------------- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:5001` |

---

### 4. Set up the database

Point `MONGODB_URI` at a reachable MongoDB Atlas cluster (or local instance), then seed the administrator account:

```bash
cd backend
npm run seed:admin
```

### 5. Run the development servers

```bash
# Terminal 1 — backend
cd backend
npm run dev    # http://localhost:5001

# Terminal 2 — frontend
cd Frontend
npm run dev    # http://localhost:5173
```

Open the app at **[http://localhost:5173](http://localhost:5173)**.

### 6. Production build (optional)

```bash
cd Frontend
npm run build
npm run preview    # http://localhost:4173
```

### Useful scripts

| Command                    | Location           | Description                       |
| -------------------------- | ------------------ | --------------------------------- |
| `npm run dev`              | Frontend / backend | Start dev server                  |
| `npm run build`            | Frontend / backend | Type-check + production build     |
| `npm run preview`          | Frontend           | Preview production build          |
| `npm run lint`             | Frontend / backend | Run ESLint                        |
| `npm run seed:admin`       | backend            | Seed the administrator account    |
| `npm run geocode:backfill` | backend            | Backfill coordinates for listings |

---

## Designs

**[Sangira — Figma Design](https://www.figma.com/design/OkPjKY4IEVUa7KgodNeEjB/Sangira-s-Project?node-id=0-1&t=6eg7Vif2RqTzShN0-1)** · **[Interactive Prototype](https://www.figma.com/proto/OkPjKY4IEVUa7KgodNeEjB/Sangira-s-Project?node-id=0-1&t=6eg7Vif2RqTzShN0-1)**

The complete UI was designed and reviewed screen by screen before implementation, covering all three roles (donor, NGO, admin) and every state, including the verification gate, the dual-confirmation pickup flow, and the admin review console.

Screenshots of implemented screens live in [`Docs/`](Docs/).

---

## Deployment

The application is deployed across a split frontend/backend architecture with a managed database and object storage.

| Component    | Platform                                       | Purpose                                             |
| ------------ | ---------------------------------------------- | --------------------------------------------------- |
| **Frontend** | [Vercel](https://vercel.com/)                  | React app, static hosting + CDN                     |
| **Backend**  | [Render](https://render.com/)                  | REST API, authentication, business logic, Socket.io |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) | Users, listings, requests, confirmations            |
| **Assets**   | [Cloudinary](https://cloudinary.com/)          | Verification documents and food-listing images      |
| **Email**    | [Brevo](https://www.brevo.com/)                | Transactional notifications                         |

**Deployment process:** the frontend is built with `VITE_API_URL` pointing at the deployed backend and served from Vercel's CDN. The backend is built (`tsc`) and run as compiled JavaScript (`node dist/server.js`) on Render, with all secrets supplied as environment variables and `CLIENT_URL` set to the Vercel origin for cross-domain CORS and secure cookie authentication. The database runs on MongoDB Atlas with the backend host allowed through network access.

**Live deployment:** [https://sangira.vercel.app](https://sangira.vercel.app)

---

## Video demo

A **5-minute** walkthrough demonstrating the platform's core flows (donor listing, NGO request, dual-confirmation pickup, and the admin console):

**[Watch the demo →](https://drive.google.com/drive/folders/1GIYLYMz1IV-jV_8DKMUlMp6eg4zEuVKO?usp=sharing)**

---
