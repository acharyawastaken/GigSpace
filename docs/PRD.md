# GigSpace - Product Requirements Document

Repo: https://github.com/acharyawastaken/GigSpace

This document describes what GigSpace needs beyond the MVP to be a real, enterprise grade product. The MVP proves the concept with two developers and a free tier stack. This document is the gap list between that and something that could carry real users, real money, and real liability.

## 1. Purpose and scope

GigSpace is a freelance marketplace connecting clients who post gigs with freelancers who bid on them, with payment held in escrow until work is marked complete. This PRD covers the requirements needed to take that concept from a hackathon build to a production service.

## 2. User roles

- Client: posts gigs, reviews bids, accepts a freelancer, pays into escrow, marks work complete, rates the freelancer
- Freelancer: browses gigs, submits bids, communicates with the client, delivers work, receives payout, rates the client
- Platform admin: not present in the MVP at all, and required before any real launch, for dispute resolution, user suspension, and payment oversight

## 3. Functional requirements beyond MVP

### Identity and trust
- Email as a secondary identifier alongside phone, since phone-only auth has no account recovery path if a SIM is lost
- KYC verification for freelancers before payout eligibility, required by Indian payment regulations once volume grows
- Admin ability to suspend or ban an account tied to fraud or repeated disputes

### Gig and bid integrity
- Rate limiting on gig posting and bidding to prevent spam and scraping
- Soft delete instead of hard delete on gigs and bids, so a dispute has a record to point to
- Audit trail on every state change to a gig (posted, bid submitted, accepted, completed, disputed)

### Payments and escrow
- A dispute and refund workflow; the MVP has no path for a client to reclaim escrow if a freelancer disappears
- Reconciliation reporting between Razorpay's records and GigSpace's internal payment table, run on a schedule
- Idempotency keys on payment creation so a retried request cannot double-charge
- Formal handling of Razorpay webhook failures and retries, not just the happy path

### Real time and notifications
- Message retention and export policy, since chat logs may be needed for dispute resolution
- Delivery guarantees on notifications, the MVP's FCM path has no fallback if a push fails to deliver
- Abuse reporting inside chat

### Platform operations
- Admin dashboard for viewing active gigs, disputes, and payment status
- Structured logging and error tracking across the backend, not console output
- Uptime monitoring and alerting on the API and WebSocket server
- Automated backups of PostgreSQL with a tested restore process
- A staging environment separate from production, since the MVP plan deploys straight to a single Render instance

## 4. Non-functional requirements

- Security: HTTPS everywhere, secrets never committed, dependency scanning, rate limiting on auth endpoints against brute force
- Privacy: a written data retention and deletion policy for user data, since phone numbers and payment history are collected
- Scalability: horizontal scaling on the backend and connection pooling on PostgreSQL, since the MVP's single Render process and single Postgres instance will not hold up past early traction
- Compliance: Razorpay's own compliance requirements around escrow and payouts should be reviewed with them directly before real money moves at scale
- Accessibility: screen reader support and minimum tap target sizes on the mobile client, not addressed in the MVP screens

## 5. Explicitly out of scope for MVP, in scope for production

- Web client
- Multi-currency support
- In-app dispute mediation with a human reviewer queue
- Freelancer skill verification beyond a self-reported profile field
- Analytics and reporting for admins on platform health and take rate

## 6. Open questions to resolve before scaling past MVP

- What is the actual legal entity handling the 10 percent platform fee, and what tax obligations follow from that
- What happens to escrowed funds if a gig is abandoned by either party with no resolution
- Does phone-only auth meet whatever compliance bar payment processing in India requires long term
