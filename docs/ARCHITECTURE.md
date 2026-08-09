# GigSpace - Architecture

Repo: https://github.com/acharyawastaken/GigSpace

## Overview

GigSpace is a freelance marketplace app with a single mobile client and a single backend service. There is no microservice split for the MVP. The backend runs REST and WebSocket traffic through one FastAPI process, backed by one PostgreSQL database. Three external services handle auth, payments, and media so the backend does not have to own that complexity.

## System layers

### Mobile client

React Native 0.74 on the Expo SDK 51 managed workflow, targeting Android first with iOS available later at no extra cost since the codebase is shared. Navigation is handled by React Navigation v6 using stack, tab, and bottom sheet patterns, with a deep linking config so notification taps land on the right screen. Server state (gigs, bids, messages, profiles) is managed by React Query, which handles caching, loading states, and refetching. Small pieces of client only state, such as the logged in user and unread message count, live in Zustand. All HTTP calls go through Axios with a JWT interceptor. React Native Paper supplies the UI components. The JWT itself is stored on device with Expo SecureStore so it is encrypted at rest.

### Backend

FastAPI 0.111 on Python 3.11, served by Uvicorn, handling both REST endpoints and WebSocket connections in the same process. SQLAlchemy 2.0 with async sessions is the ORM layer against PostgreSQL, with asyncpg as the driver. Alembic manages schema migrations so tables change without being dropped. Every request and response is validated through Pydantic v2 models. Real time chat runs through python-socketio, managing one WebSocket room per accepted bid pair. Secrets and config load through python-dotenv from a .env file that is never committed.

### Database

A single PostgreSQL 16 instance, hosted on Render's managed Postgres, holds every structured entity: users, gigs, bids, payments, messages, ratings, and FCM tokens. The MVP scale does not need a data warehouse or a separate read replica.

### Auth

Firebase Phone Auth handles the OTP flow on the client, backed by Firebase Admin SDK on the server for verifying tokens. After a successful Firebase verification, the backend issues its own app level JWT with python-jose, and that JWT is what every subsequent request carries. This keeps Firebase scoped to identity only, while authorization inside the app stays under GigSpace's own control.

### Payments and escrow

Razorpay handles all money movement. The RN SDK renders the native checkout sheet for UPI, card, and netbanking. The Python SDK on the backend creates orders, verifies webhook signatures, and triggers Razorpay Route transfers. Escrow is modeled as a status field on the payment record: held after checkout, then released through Razorpay Route with a 90 percent freelancer and 10 percent platform split once a gig is marked complete.

### Real time and notifications

Chat and push notifications are treated as one layer since both are about getting a message to a user immediately. python-socketio on the backend pairs with socket.io-client on the RN side for chat. Firebase Cloud Messaging handles push delivery for events like a new bid, a new message, an accepted bid, or a released payment, and Expo Notifications on the client registers the FCM token and handles foreground and background push.

### Media storage

Cloudinary stores avatars and chat images on its free tier, which includes CDN delivery and automatic image optimization. Binary image data is never stored in PostgreSQL; the backend only stores the secure_url that Cloudinary returns after upload.

### Deploy and infrastructure

The backend deploys to Render as a web service on the free tier, alongside the managed Postgres instance in the same account. Mobile builds go through EAS Build so neither contributor needs a local Android SDK, and APKs move through the Play Store internal testing track before any public release. There is no Kubernetes or container orchestration layer at this scale, and none is planned until the MVP proves out.

## Data flow example: a completed gig

A client posts a gig, which lands in PostgreSQL through the gig router. A freelancer submits a bid, also written to PostgreSQL. When the client accepts a bid, the backend flips the gig to locked, and Sameera's payment flow creates a Razorpay order and marks escrow as held. That acceptance also triggers a notification through Pranav's notification service, and unlocks a WebSocket chat room scoped to that bid pair. Once the client marks the gig complete, the backend calls Razorpay Route to release funds with the 90/10 split, flips gig_status to completed, and that status change is what triggers the ratings prompt on both sides.

## Ownership boundaries

Sameera owns auth, the gig system, bidding, and payments plus escrow. Pranav owns chat, notifications, profiles, and ratings. Shared responsibility covers the initial Expo and FastAPI scaffold, the PostgreSQL schema design, code review on both sides' pull requests, and deployment plus Play Store submission. The one file both sides touch is backend/models/schemas.py, and any new shared field there gets agreed on verbally before it is added, not discovered in a diff.
