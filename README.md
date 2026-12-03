# ShipNex

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)
![Node Express](https://img.shields.io/badge/Node.js-Express-green?style=flat-square&logo=node.js)
![MongoDB Prisma](https://img.shields.io/badge/MongoDB-Prisma-emerald?style=flat-square&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS_v4-38bdf8?style=flat-square&logo=tailwind-css)
![Gemini AI](https://img.shields.io/badge/Google-Gemini_AI-4285f4?style=flat-square&logo=google-gemini)
![MapLibre GL](https://img.shields.io/badge/MapLibre-GL-396cb2?style=flat-square&logo=mapbox)
![OpenFreeMap](https://img.shields.io/badge/OpenFreeMap-Vector_Tiles-2e8b57?style=flat-square&logo=openstreetmap)
![Redis](https://img.shields.io/badge/Redis-Caching-dc382d?style=flat-square&logo=redis)
![Docker](https://img.shields.io/badge/Docker-Container-2496ed?style=flat-square&logo=docker)
![Vercel](https://img.shields.io/badge/Vercel-Frontend-black?style=flat-square&logo=vercel)
![Render](https://img.shields.io/badge/Render-Backend-46a2f1?style=flat-square&logo=render)
![License MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

**ShipNex** is a full-stack, multi-tenant logistics, parcel tracking, and AI operations platform. Built for courier companies, sorting hubs, delivery fleets, and end-customers, it combines role-based operational dashboards, real-time public shipment tracking, QR/barcode label workflows, an interactive global partner map, and **Nexi** — a grounded Gemini-powered AI shipment assistant with voice input and delivery ETA prediction.

---

## 🌟 Key Features

- **Nexi AI Shipment Assistant:** Floating, voice-enabled AI chatbot powered by Google Gemini (`@google/genai`). Automatically detects `SX-XXXXX` tracking IDs, grounds every answer in live MongoDB shipment manifests and timeline events to prevent hallucinations, supports English & Hindi/Hinglish conversations, and includes Web Speech API voice input.
- **AI Delivery ETA Prediction:** Estimates transit duration and expected delivery dates using Gemini (`gemini-2.5-flash`) with an automatic heuristic fallback and Redis caching.
- **Company Admin Portal:** Create and manage shipments, generate printable QR + Barcode shipping labels, manage hubs and team members, and monitor tenant-level analytics.
- **Hub Manager Station:** Scan incoming parcels via live device camera (QR codes & 1D barcodes) and route shipments to delivery drivers.
- **Delivery Driver App:** View assigned daily route queues, update live parcel statuses (`picked_up`, `at_sorting`, `in_transit`, `out_for_delivery`, `delivered`, `failed`), and upload Proof of Delivery (POD) photos.
- **Public Tracking & Global Partner Map:** Responsive real-time tracking portal for customers plus an interactive MapLibre GL + OpenFreeMap vector network map with custom viewport clustering.
- **High-Performance Caching & Notifications:** Redis caching with graceful fallback, in-flight promise deduplication for concurrent tracking/prediction requests, and automated email notifications via Brevo HTTP API / Nodemailer.
- **Multi-Tenant Architecture & RBAC:** Tenant-isolated data models (`Tenant`, `User`, `Shipment`, `ShipmentEvent`, `Hub`, `Partner`) with Super Admin oversight.

---

## 📸 Screenshots

| Public Landing Page | Company Admin Dashboard |
| :---: | :---: |
| ![Landing Page](./frontend/public/screenshots/landing.png?v=2) | ![Admin Dashboard](./frontend/public/screenshots/admin-dashboard.png) |
| *Modern public tracking and marketing site* | *Manage shipments, team roles, and platform metrics* |

| Hub Barcode Scanner | Delivery Driver App |
| :---: | :---: |
| ![Hub Scanner](./frontend/public/screenshots/hub-scanner.png) | ![Delivery App](./frontend/public/screenshots/delivery-app.png) |
| *Fast, camera-based local sorting logic* | *Live route tracking and Proof of Delivery (POD)* |

---

## 🛠 Tech Stack & Tools

### **Frontend (`frontend/`)**
- **Framework & Language:** Next.js 16 (App Router, API Route Proxies, Middleware), React 19, TypeScript 5, React Compiler (`babel-plugin-react-compiler`)
- **Styling & Theme:** Tailwind CSS v4 (`@tailwindcss/postcss`), `next-themes` (Dark/Light mode), `lucide-react` icons, `next/font/google` (`Inter`, `Outfit`, `DM_Sans`, `Geist_Mono`)
- **Animations & Smooth Scrolling:** GSAP (`ScrollTrigger`), Lenis smooth scroll, Framer Motion (`@rive-app/react-canvas` also bundled)
- **Maps & Geo Visualization:** MapLibre GL + `react-map-gl` with OpenFreeMap Positron vector tiles & custom marker clustering
- **QR / Barcodes & Voice:** `html5-qrcode` (camera scanner), `react-qr-code` & `react-barcode` (shipping labels), Browser Web Speech API (`SpeechRecognition`)

### **Backend (`backend/`)**
- **Runtime & Framework:** Node.js, Express.js (`cors`, `cookie-parser`)
- **Database & ORM:** MongoDB + Prisma ORM (`@prisma/client`)
- **AI Integration:** Google GenAI SDK (`@google/genai`) — `gemini-flash-lite-latest` (with `gemini-3.1-flash-lite` fallback) for Nexi chat and `gemini-2.5-flash` for delivery ETA prediction
- **Caching & Concurrency:** Redis (`redis`) for shipment & prediction caching + in-memory in-flight promise deduplication
- **Authentication & Security:** JWT (`jsonwebtoken`) stored in HTTP-only cookies (`shipnex-session`), `bcryptjs` password hashing, role-based & tenant-scoped middleware
- **File Uploads & Email:** `multer` for Proof of Delivery (POD) uploads, `nodemailer` + Brevo HTTP API (`api.brevo.com`) for cloud-friendly transactional emails

### **DevOps & Deployment**
- **Containerization:** Docker & Docker Compose (`docker-compose.yml` for frontend, backend, and local Redis)
- **Hosting & Config:** Vercel (Frontend) & Render (`render.yaml` for Backend API)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB connection string (`DATABASE_URL`)
- Google Gemini API key (`GEMINI_API_KEY`) for Nexi AI & ETA predictions *(optional — heuristic fallback is built in)*
- Redis instance *(optional — runs in fallback mode if Redis is unavailable)*

### 1. Clone & Install
Install dependencies for both the backend and frontend:

```bash
# Install backend dependencies
cd backend
npm install
npx prisma generate

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Variables
Create a `.env` file in the `backend` folder:
```env
PORT=5000
DATABASE_URL="mongodb+srv://<username>:<password>@cluster0.mongodb.net/shipnex?retryWrites=true&w=majority"
JWT_SECRET="your_super_secret_key"
FRONTEND_URL="http://localhost:3000"
GEMINI_API_KEY="your_gemini_api_key"
REDIS_URL="redis://127.0.0.1:6379"

# Optional Email Configuration (Brevo HTTP API / SMTP)
SMTP_HOST="smtp-relay.brevo.com"
SMTP_PORT="587"
SMTP_SECURE="false"
EMAIL_USER="your_email_or_smtp_user"
EMAIL_PASS="your_smtp_password"
BREVO_API_KEY="your_brevo_api_key"
SENDER_EMAIL="noreply@shipnex.com"
```

Create a `.env.local` file in the `frontend` folder:
```env
BACKEND_URL="http://localhost:5000"
```

### 3. Run the Development Servers

Open two terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to view the application!

### 4. Run with Docker Compose (Optional)
Run the entire stack (Frontend, Backend, and local Redis container) via Docker:

```bash
docker-compose up --build
```

This launches:
- **Frontend** on `http://localhost:3000`
- **Backend** on `http://localhost:5000`
- **Redis** on port `6379`

---

## 🔒 Roles & Access

ShipNex uses a unified login portal and routes users based on their assigned role:
- **`superadmin`:** Platform-wide tenant management and oversight.
- **`admin`:** Company management — create shipments, print labels, manage hubs & team accounts (can sign up via `/signup`).
- **`hub`:** Sorting facility operations — QR/barcode scanning and driver assignment.
- **`delivery`:** Field delivery operations — route queue updates and Proof of Delivery (POD) uploads.

*(Hub Managers and Delivery Drivers have their accounts provisioned by their Company Admin.)*

---

## 📄 License
This project is licensed under the MIT License.
