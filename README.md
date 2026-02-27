# Health-AII

AI-assisted Healthcare Chat & Medical Report Analysis — a full-stack app for chat, report upload, and AI-driven insights.

## Project Overview

This project is a full-stack healthcare assistant that combines a responsive React frontend (Vite + TypeScript) with a Node.js/Express backend. Users can sign in, chat with an AI assistant, upload medical reports/images, and receive AI-powered analysis and summaries. Conversations and reports are persisted in MongoDB and media is stored via Cloudinary.

## Core Features

- Auth: Sign-up / sign-in flows and protected routes.
- Chat: Conversational UI with persisted messages and chat metadata.
- Report Uploads: Upload and attach medical reports or images to chats.
- AI Analysis: Server-side AI integration that analyzes reports and generates summaries/insights.
- Storage: MongoDB (Mongoose) for data persistence; Cloudinary for media uploads.
- REST APIs: Endpoints for chats, messages, AI interactions, and uploads.

## Tech Stack

- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Media: Cloudinary
- AI: Custom AI service integration (see `server/ai/aiServices.js`)
- Package manager: pnpm / npm

## Getting Started (Quick)

Prerequisites: Node.js (16+ recommended), MongoDB instance, Cloudinary account (optional for uploads).

1. Clone the repo

```bash
git clone <your-repo-url>
cd health-aii-2
```

2. Server: install & run

```bash
cd server
pnpm install   # or npm install
cp .env.example .env
# set MONGO_URI, CLOUDINARY_*, JWT_SECRET
pnpm start     # or npm start
```

3. Client: install & run

```bash
cd client
pnpm install   # or npm install
pnpm run dev   # or npm run dev
```

The client runs on Vite (typically http://localhost:5173) and the server on the port defined in `server/.env` (default 5000).

## Environment Variables

Set these in `server/.env`:

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — secret for authentication tokens
- `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — for media uploads (optional)
- `PORT` — server port (optional)

## Project Structure (high level)

- `client/` — React + TypeScript frontend (Vite)
- `server/` — Node/Express backend, routes, controllers, models
- `server/ai/` — AI integration services
- `server/models/` — Mongoose schemas (chats, messages, reports)
- `server/routes/` — API routes for chats, messages, AI

## Where to look first

- Frontend entry: `client/src/main.tsx`
- Chat UI: `client/src/components/chat/`
- Backend entry: `server/server.js`
- AI integration: `server/ai/aiServices.js`

## Contributing

PRs welcome. Create an issue for larger changes and include reproduction steps. Keep changes focused and add tests where appropriate.

## License

Specify a license for the repository (e.g., MIT) or remove this section if not applicable.
