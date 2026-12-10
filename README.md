# SuRushi Trade – Simulated Paper Trading Platform

> **Educational & Simulation Disclaimer:** SuRushi Trade is a **simulated stock paper-trading platform** built for learning and portfolio demonstration. All balances (virtual INR), orders, positions, holdings, and profit/loss figures are 100% simulated. SuRushi is **not** a SEBI-registered broker or investment advisor, executes no real exchange orders, and provides no financial advice.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-surushi--web.onrender.com-387ed1?style=flat-square)](https://surushi-web.onrender.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248?style=flat-square)](https://www.mongodb.com/)

---

## Table of Contents

1. [Project Overview & Purpose](#1-project-overview--purpose)
2. [Key Features](#2-key-features)
3. [Technologies & Tools Used](#3-technologies--tools-used)
4. [Architecture & Folder Structure](#4-architecture--folder-structure)
5. [Application Workflow](#5-application-workflow)
6. [Installation & Setup Instructions](#6-installation--setup-instructions)
7. [Environment Configuration](#7-environment-configuration)
8. [Running Locally & Testing](#8-running-locally--testing)
9. [Live Demo & Screenshots](#9-live-demo--screenshots)

---

## 1. Project Overview & Purpose

New retail investors often struggle to learn order placement, position sizing, margin usage, and profit/loss accounting without risking real capital. **SuRushi Trade** solves this by providing a full-stack simulated equity trading environment where every user starts with **₹1,00,000 in virtual INR**.

Unlike static UI clones, the platform enforces **server-authoritative market pricing**, **atomic multi-collection updates** across MongoDB, **weighted-average cost accounting**, and **realised/unrealised P&L tracking** against delayed NSE market data.

---

## 2. Key Features

### Landing & Authentication Portal (`frontend/`)
* **Multi-Page Marketing & Guide Site:** Home, About, Products, Simulated Pricing/Fee Guide, and Help/Support FAQ pages.
* **User Signup & Login:** Email/password authentication with `bcrypt` hashing and JWT session issuance.
* **1-Click Demo Account:** Instant access to a pre-configured `Demo Trader` account with ₹1,00,000 virtual capital via `POST /api/auth/demo`.
* **Cross-Origin Session Resilience:** Issues `HttpOnly` cookies (`SameSite=None; Secure` in production) with automatic `Authorization: Bearer` header fallback when browsers restrict third-party cookies across subdomains.

### Trading Terminal Dashboard (`dashboard/`)
* **Live Market Indices & Searchable Watchlist:** Tracks 5 Indian indices (`NIFTY 50`, `SENSEX`, `BANKNIFTY`, `NIFTY IT`, `NIFTY AUTO`) and 50 NSE equities via delayed Yahoo Finance feeds (60s server cache + deterministic static fallback).
* **Stock Analytics Modal:** Displays interactive `5D`, `1M`, and `3M` historical closing price line charts (`GET /api/market/history/:symbol`) with direct Buy/Sell triggers.
* **Server-Validated Market Orders:** Accessible Buy/Sell modal showing server LTP, quick quantity chips, estimated cost, available virtual cash, and submit-lock protection against duplicate clicks.
* **Portfolio & Financial Ledger:**
  * **Dashboard Summary:** Available/used margin, holdings/positions counts, total investment, current value, unrealised P&L, realised P&L, and a **Portfolio Allocation** doughnut chart.
  * **Holdings & Positions:** Enriched with current LTP, weighted-average cost (`avg`), net percentage, day change, and a Holdings Market Value bar chart.
  * **Orders & Trade Book:** Filterable by `ALL / BUY / SELL` and symbol search, displaying executed fills, realised P&L per sell, and overall sell win rate.
  * **Virtual Wallet & Reset:** Add or withdraw simulated INR and reset the entire paper portfolio back to ₹1,00,000 anytime.

---

## 3. Technologies & Tools Used

| Area | Stack & Libraries |
|---|---|
| **Landing & Auth App (`frontend/`)** | React `^19.2.7`, React Router DOM `^6.30.4`, Axios `^1.18.1`, Bootstrap `5.3.8` (CDN), React Testing Library & Jest |
| **Trading Terminal (`dashboard/`)** | React `^19.2.7`, Redux Toolkit `^2.12.0`, React Redux `^9.3.0`, React Router DOM `^6.30.4`, Chart.js `^4.5.1` (`react-chartjs-2`), Material UI Icons `^9.2.0`, Axios `^1.18.1` |
| **Backend API (`backend/`)** | Node.js, Express `^5.2.1`, Mongoose `^9.7.3`, `jsonwebtoken` `^9.0.3`, `bcrypt` `^6.0.0`, `helmet` `^9.0.0`, `express-rate-limit` `^8.7.6`, `cors` `^2.8.6`, `cookie-parser` `^1.4.7`, `dotenv` `^17.4.2` |
| **Database** | MongoDB (6 collections: `users`, `funds`, `holdings`, `positions`, `orders`, `trades`) |
| **Market Data Feed** | Yahoo Finance delayed Spark & Chart HTTP endpoints (via Node `fetch`) with in-memory TTL caching and static fallback |
| **Testing & Deployment** | Jest `^30.5.2`, Supertest `^7.3.2`, Render (`render.yaml` blueprint) |

---

## 4. Architecture & Folder Structure

SuRushi uses a decoupled three-package architecture so the marketing/auth portal, trading terminal, and REST API scale and deploy independently.

```mermaid
flowchart LR
    User["User Browser"] -->|"HTTPS / :3000"| FE["frontend/ (Landing & Auth SPA)"]
    User -->|"HTTPS / :3001"| DBApp["dashboard/ (Redux Trading Terminal)"]
    FE -->|"Axios (Cookie + Bearer)"| API["backend/ (Express 5 REST API :8080)"]
    DBApp -->|"Axios (Cookie + Bearer)"| API
    API -->|"60s Cached Spark/Chart"| Yahoo["Yahoo Finance Delayed NSE Feed"]
    API -->|"Mongoose 9 ODM"| Mongo[("MongoDB")]
```

```text
SuRushi Trade/
├── .gitignore
├── README.md
├── render.yaml                  # Render multi-service deployment blueprint
├── backend/                     # Express 5 + Mongoose REST API
│   ├── .env.example
│   ├── index.js                 # App setup, Helmet, CORS, rate limiters, /health
│   ├── controllers/
│   │   └── AuthController.js    # Signup, Login, DemoLogin, Logout
│   ├── middleware/
│   │   └── AuthMiddleware.js    # Cookie + Bearer JWT verification
│   ├── services/
│   │   ├── marketDataService.js # Cached Yahoo delayed NSE quotes & chart history
│   │   └── orderService.js      # Validation, server pricing, atomic Buy/Sell ledger
│   ├── routes/                  # Auth, Market, Dashboard, Funds, Holdings, Positions, Orders, Trades
│   ├── model/                   # Mongoose models (Users, Funds, Holdings, Positions, Orders, Trades)
│   ├── schemas/                 # Mongoose schemas with indexes and constraints
│   ├── data/instruments.js      # 50 NSE stock & 5 index definitions + fallback prices
│   ├── utils/SecretToken.js     # JWT token generator (3-day expiry)
│   └── tests/api.test.js        # Jest + Supertest API & financial integrity tests
├── frontend/                    # CRA React 19 Landing & Auth Application
│   ├── .env.example
│   ├── .env.development / .env.production
│   └── src/
│       ├── axios.js             # Pre-configured Axios client
│       ├── services/AuthService.js
│       ├── landing-page/        # home/, about/, products/, pricing/, support/, signup/
│       └── test/Hero.test.js
└── dashboard/                   # CRA React 19 + Redux Toolkit Trading Terminal
    ├── .env.example
    ├── .env.development / .env.production
    └── src/
        ├── api/                 # client.js (Bearer fallback + hash capture), AuthApi.js
        ├── redux/Store.js       # 7 Redux slices (market, dashboard, funds, holdings, positions, orders, trades)
        ├── slices/              # Async thunks for API data
        └── components/          # Home auth gate, TopBar, Menu, WatchList, OrderWindow,
                                 # StockAnalyticsModal, Summary, Holdings, Positions, Funds,
                                 # Apps, ToastContext, order/{Orders, OrdersTable, TradeBook}
```

---

## 5. Application Workflow

1. **Onboarding & Session Setup:**
   * A user signs up (`POST /api/auth/signup`), logs in (`POST /api/auth/login`), or clicks **Try Demo Account** (`POST /api/auth/demo`).
   * Signup initializes a `Funds` document with **₹1,00,000** virtual cash and issues an `HttpOnly` JWT cookie plus a Bearer token fallback passed safely via URL hash (`#token=...`) to the dashboard.
2. **Session Guard & Market Sync:**
   * On load, `dashboard` verifies the session via `GET /api/auth/verify` (showing a login/demo gate if unauthenticated), then polls `GET /api/market/quotes` every 60 seconds.
3. **Order Execution (`Buy` / `Sell`):**
   * User selects a stock from `WatchList`, `Holdings`, `Positions`, or `StockAnalyticsModal`, enters a whole-number quantity (`1–100,000`), and submits.
   * `orderService.js` ignores any client-supplied price, fetches the authoritative quote from `marketDataService`, and runs a MongoDB transaction (with atomic `findOneAndUpdate` fallback):
     * **Buy:** Verifies `availableCash >= totalAmount`, debits cash, increments `usedMargin`, updates weighted-average cost in `Positions` & `Holdings`, and logs `Orders` + `Trades`.
     * **Sell:** Verifies `qty >= requestedQty`, decrements/removes `Positions` & `Holdings`, credits sale proceeds to `availableCash`, releases cost-basis `usedMargin`, computes `realizedPnL = (sellPrice - avgCost) * qty`, and logs `Orders` + `Trades`.
4. **Portfolio & P&L Refresh:**
   * Dashboard refreshes all Redux slices (`Positions`, `Holdings`, `Orders`, `Trades`, `Funds`, `Dashboard`), updating charts, P&L totals, and wallet balances immediately.

### Key API Endpoints

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `GET` | `/health` | Public | API & MongoDB connection health check |
| `POST` | `/api/auth/signup` | Public | Register user & create ₹1,00,000 virtual wallet |
| `POST` | `/api/auth/login` | Public | Authenticate user & issue session JWT |
| `POST` | `/api/auth/demo` | Public | Launch demo paper-trading session |
| `POST` | `/api/auth/logout` | Public | Clear auth cookie |
| `GET` | `/api/auth/verify` | JWT | Validate session & return user info |
| `GET` | `/api/market/quotes` | Public | Delayed NSE quotes & indices (`?refresh=true` supported) |
| `GET` | `/api/market/history/:symbol` | Public | 5D / 1M / 3M historical close prices |
| `GET` | `/api/dashboard/summary` | JWT | Portfolio KPIs, live P&L & allocation |
| `GET` | `/api/funds` | JWT | Fetch virtual wallet balances |
| `POST` | `/api/funds/add` / `withdraw` | JWT | Add or withdraw simulated funds |
| `POST` | `/api/funds/reset` | JWT | Reset account to ₹1,00,000 & clear trades |
| `GET` | `/api/holdings/allHoldings` | JWT | Holdings enriched with live/cached LTP |
| `GET` | `/api/positions/allPositions` | JWT | Positions enriched with live/cached LTP |
| `POST` | `/api/positions/buyStock` / `sellStock` | JWT | Execute server-validated simulated order |
| `GET` | `/api/orders/allOrders` | JWT | User order history |
| `GET` | `/api/trades/allTrades` | JWT | User trade book with realised P&L |

---

## 6. Installation & Setup Instructions

### Prerequisites
* **Node.js** `18+` (verified on Node `v26.3.1` and npm `11.16.0`)
* **MongoDB** (MongoDB Atlas cluster or local MongoDB server)

### Install Dependencies

```bash
git clone <your-repository-url>
cd "SuRushi Trade"

cd backend && npm install
cd ../frontend && npm install
cd ../dashboard && npm install
```

---

## 7. Environment Configuration

Use the included `.env.example` templates in each directory to configure your local environment.

### `backend/.env`
```env
PORT=8080
MONGO_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/surushi_trade
JWT_SECRET=replace_with_a_strong_random_64_char_secret
FRONTEND_URL=http://localhost:3000
DASHBOARD_URL=http://localhost:3001
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
NODE_ENV=development
```

### `frontend/.env.development`
```env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_DASHBOARD_URL=http://localhost:3001
```

### `dashboard/.env.development`
```env
REACT_APP_API_URL=http://localhost:8080
REACT_APP_LANDING_URL=http://localhost:3000
```

> **Production Note (`render.yaml`):** Both `frontend/.env.production` and `dashboard/.env.production` point to `https://surushi-api.onrender.com`. In Render's `surushi-api` environment variables, set `NODE_ENV=production`, `MONGO_URL`, `JWT_SECRET`, and `ALLOWED_ORIGINS=https://surushi-web.onrender.com,https://surushi-dashboard.onrender.com`.

---

## 8. Running Locally & Testing

Start all three services in separate terminals:

```bash
# Terminal 1 – Backend API (http://localhost:8080)
cd backend
npm run dev

# Terminal 2 – Landing & Auth App (http://localhost:3000)
cd frontend
npm start

# Terminal 3 – Trading Terminal (http://localhost:3001)
# macOS / Linux:
cd dashboard && PORT=3001 npm start
# Windows PowerShell:
cd dashboard; $env:PORT=3001; npm start
```

### Running Tests & Production Builds

```bash
# Backend API & financial integrity suite (Jest + Supertest)
cd backend && npm test

# Frontend component tests
cd frontend && npm test -- --watchAll=false

# Production builds
cd frontend && npm run build
cd dashboard && npm run build
```

---

## 9. Live Demo & Screenshots

* **Live Landing & Auth Portal:** https://surushi-web.onrender.com/
* **Live Trading Terminal:** https://surushi-dashboard.onrender.com/ *(includes 1-click **Try Demo Account** button)*
* *(Note: Free-tier Render instances sleep after inactivity, so the first API request after idle time may take ~20–30 seconds to wake up.)*

### Screenshots
> *Screenshots can be added to a `docs/screenshots/` folder and embedded below after capturing the live views:*
> - Landing & Pricing Pages (`/`, `/pricing`)
> - Trading Dashboard Summary & Portfolio Allocation
> - Watchlist Search, Stock Price History Modal & Market Order Modal
> - Holdings, Orders & Trade Book Views
