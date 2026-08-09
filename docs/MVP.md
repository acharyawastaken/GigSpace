# GigSpace - MVP TLDR

Repo: https://github.com/acharyawastaken/GigSpace

## What it is

A freelance marketplace app, mobile only, Android first. A client posts a gig. A freelancer bids on it. The client accepts a bid, pays into escrow through Razorpay, the two chat in real time, and once the work is done the client marks it complete and the escrow releases to the freelancer minus a 10 percent platform cut. Both sides rate each other afterward.

## The whole flow in one paragraph

Sign up with a phone number and OTP, no password. Pick a role, client or freelancer. A client posts a gig with a title, description, category, budget, and deadline. Freelancers browse and filter gigs, then submit a bid with a price, cover note, and delivery estimate. The client reviews bids, checks the freelancer's profile and rating, and accepts one. That locks the gig, opens a chat room between the two, and starts the payment: the client pays through Razorpay's checkout and the money sits in escrow. They coordinate and deliver the work over chat, which supports text and image attachments with read receipts. When the client is satisfied, they mark the gig complete, which releases the escrowed payment through Razorpay Route as a 90/10 split. Both sides then rate and review each other. Push notifications fire at each key step: new bid, bid accepted, new message, payment released.

## Screens, 14 total, 7 per owner

Sameera's 7: Splash, OTP, Role Picker, Profile Setup, Browse Gigs, Gig Detail, Post Gig, My Gigs, View Bids, My Bids, Razorpay Checkout. (Note: this list runs slightly over 7 in raw screen count across her 4 features, the 7 figure is the rounded per person average across all 14 screens.)

Pranav's 7: Chat, Notifications, My Profile, Public Profile, Edit Profile, Rate and Review, plus supporting components like MessageBubble and ReviewCard.

## What is not in the MVP

No web client. No admin dashboard. No dispute resolution flow. No KYC. No multi-currency. No email login, phone only. No refunds. If any of these come up in a request, treat it as a PRD item, not an MVP fix.

## Why the stack looks the way it does

Every choice optimizes for two people shipping in 8 weeks on free tiers: Expo instead of bare React Native so there is no local Android SDK dependency, FastAPI because both REST and WebSocket can live in one process, Render's free Postgres instead of a separate managed database vendor, Firebase for auth since it hands off SMS OTP delivery entirely, Razorpay because it natively supports the escrow split GigSpace needs through Razorpay Route, and Cloudinary so the backend never has to touch binary image data.

## Ownership at a glance

Sameera: auth, gig posting and browsing, bidding, payments and escrow.
Pranav: chat, notifications, profiles, ratings.
Both: initial scaffold, schema design, code review, deployment.
