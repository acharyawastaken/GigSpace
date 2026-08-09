# GigSpace - Implementation Plan

Repo: https://github.com/acharyawastaken/GigSpace

This plan turns the tech stack and work split into a phased build order. Two contributors, Pranav and Sameera, work in parallel branches after a shared kickoff week. Each phase maps to what should exist in the repo, and what documentation should be updated, by the end of that phase.

## Phase 0: Kickoff (Week 1)

Both contributors work together in the same session, committing directly to main. This is the only week without branch separation.

- Set up Expo managed workflow project, install React Navigation, Zustand, React Query, Axios
- Scaffold FastAPI project with main.py, Uvicorn entrypoint, folder layout for routers, services, models
- Design the full PostgreSQL schema together (users, gigs, bids, payments, messages, ratings, fcm_tokens) and commit it as Alembic migrations
- Agree on shared file: backend/models/schemas.py
- Set up .env.example with every key both sides expect to need
- Documentation to produce: README.md with setup steps, ARCHITECTURE.md draft, .env.example

## Phase 1: Core ownership features (Weeks 2 to 3)

Sameera:
- F1 Auth: Firebase Phone OTP, role picker, profile setup, JWT issuance and storage
- F2 Gig system: post gig, browse gigs with filters, gig detail, full CRUD on /gigs

Pranav:
- F7 Profiles: GET/PUT user endpoints, My Profile and Edit Profile screens, Cloudinary avatar upload
- F8 Ratings: POST /ratings, GET /ratings/user, Rate and Review screen, average rating field on user model

Exit check: a user can register by phone, pick a role, set up a profile, and browse or post a gig.

## Phase 2: Transaction and communication core (Weeks 4 to 5)

Sameera:
- F3 Bidding: submit bid, view bids per gig, accept or decline, gig locks on accept
- F4 Payments start: Razorpay order creation, RN SDK checkout, escrow_status set to held

Pranav:
- F5 Chat backend: WebSocket manager, message model, GET /messages/{room_id}
- F5 Chat frontend: ChatScreen, Socket.io client, MessageBubble, image picker with Cloudinary upload, read receipts

Interface contract to lock in before this phase starts: Pranav's chat service calls GET /bids/{id}/status, owned by Sameera, before opening a WebSocket room.

Exit check: a freelancer can bid, a client can accept, and the two can message each other once accepted.

## Phase 3: Money and notifications (Week 6)

Sameera:
- F4 Escrow and payout: Razorpay Route transfer on Mark Complete, POST /payments/release, 90/10 split logic

Pranav:
- F6 Notifications: FCM token registration, notification_service.py, trigger hooks wired into bid, message, and payment routes, NotificationsScreen

Interface contracts to lock in:
- Sameera calls notification_service.send() with type bid_accepted and type payment_released instead of writing FCM code herself
- Pranav's rating prompt reads gig_status set to completed by Sameera's Mark Complete endpoint

## Phase 4: Integration and polish (Weeks 7 to 8)

Week 7:
- Sameera runs a full demo flow test end to end and fixes edge cases in the bid to payment to complete chain, and helps wire FCM triggers into her own routes
- Pranav finishes deep linking so a notification tap opens the correct screen, and wires public profile links into bid cards

Week 8:
- Backend deployed to Render, APK signed through EAS Build, both submit to the Play Store internal testing track
- Pranav adds loading skeletons, error toasts, and empty states across screens
- Both record a demo video and finalize the README

## Documentation checkpoints

- End of Phase 0: README.md and ARCHITECTURE.md exist and are accurate
- End of Phase 1: PRD.md reviewed against what auth, gigs, profiles, and ratings actually shipped
- End of Phase 2: MVP.md updated to reflect the working bid to chat flow
- End of Phase 4: CLAUDE.md audit log should show a clean trail of commits from kickoff to Play Store submission

## Branching and merge rules referenced by this plan

main is production only, both approve before merge. dev is the integration branch. Feature branches follow the pattern owner/feature, for example sameera/auth or pranav/chat. Every feature branch merges into dev by Friday of its week to avoid long-lived divergence. No one edits the other person's owned files directly; if a route or field is needed from the other side, it gets exposed and asked for, not touched.
