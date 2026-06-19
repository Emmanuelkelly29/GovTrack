# GovTrack Nigeria — Ogun State Project Monitoring System

> **Government Project Monitoring, Transparency, Accountability & Performance Management System (GPTAPS)**  
> Built for Ogun State Government, Nigeria. Scalable to all 36 Nigerian states.

---

## System Name
**GovTrack Nigeria** — *Ogun State Project Monitoring & Accountability System (OSPMAS)*

---

## Tech Stack

| Layer       | Technology                              |
|-------------|----------------------------------------|
| Frontend    | Next.js 14, React 18, TypeScript       |
| Styling     | Tailwind CSS (custom dark theme)       |
| Database    | PostgreSQL (via Prisma ORM)            |
| Auth        | NextAuth.js (JWT, 2FA ready)           |
| Storage     | AWS S3 (documents, images, videos)     |
| AI          | OpenAI GPT + Google Gemini             |
| SMS         | Termii (Nigerian SMS gateway)          |
| Email       | SendGrid                               |
| Maps        | Leaflet.js / Mapbox (Phase 2)          |
| Mobile      | Flutter (Phase 3)                      |

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
# Fill in your DATABASE_URL, NEXTAUTH_SECRET, etc.
```

Optional live ground-view integration:
- Add `WINDY_WEBCAMS_API_KEY` to `.env.local` to enable nearby verified public webcam feeds on project and map views.
- Without the key, the app keeps the aerial map, Mapillary, Street View, and uploaded field-video fallbacks.

Optional higher-resolution imagery integration:
- Add `SKYFI_API_TOKEN` to `.env.local` after creating a SkyFi account if you want to connect account-backed satellite imagery workflows.
- Windy key signup: `https://api.windy.com/keys`
- SkyFi signup: `https://app.skyfi.com/register?from=/profile`
- SkyFi API information: `https://skyfi.com/en/api`
- Important: SkyFi free open data is not sharper than the current map for rooftop inspection. The sharper imagery path is typically commercial archive or tasking, not the free open-data layer.

### 3. Set up database
```bash
npm run db:generate   # Generate Prisma client
npm run db:push       # Push schema to DB
npm run db:studio     # Open Prisma Studio (optional)
```

### 4. Start development
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Demo Accounts (Development)

| Role             | Email                              | Password     | Dashboard URL        |
|------------------|------------------------------------|--------------|----------------------|
| Governor         | governor@ogunstate.gov.ng          | (any)        | `/governor`          |
| Super Admin      | admin@ogunstate.gov.ng             | (any)        | `/admin`             |
| Commissioner     | commissioner@ogunstate.gov.ng      | (any)        | `/commissioner`      |
| Contractor       | contractor@company.ng              | (any)        | `/contractor`        |
| Auditor          | auditor@ogunstate.gov.ng           | (any)        | `/auditor`           |
| LGA Officer      | lga@ogunstate.gov.ng               | (any)        | `/lga`               |

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/                    # Login & Register pages
│   │   ├── layout.tsx             # Split-panel auth layout
│   │   ├── login/page.tsx         # Sign in with demo accounts
│   │   └── register/page.tsx      # 4-step registration wizard
│   ├── (dashboard)/               # Protected dashboard routes
│   │   ├── layout.tsx             # Sidebar + main layout
│   │   ├── governor/page.tsx      # Executive dashboard
│   │   ├── admin/page.tsx         # Admin / user management
│   │   ├── commissioner/page.tsx  # Ministry dashboard
│   │   ├── contractor/page.tsx    # Contractor upload portal
│   │   ├── lga/page.tsx           # LGA performance dashboard
│   │   └── projects/page.tsx      # All projects (table + grid)
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth handler
│   │   ├── projects/route.ts      # Projects CRUD API
│   │   ├── dashboard/stats/       # Dashboard statistics
│   │   └── whistleblower/         # Anonymous reports
│   ├── page.tsx                   # Landing page
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles + design tokens
├── components/
│   └── layout/
│       ├── Sidebar.tsx            # Collapsible sidebar (role-aware)
│       └── Header.tsx             # Topbar with notifications
├── lib/
│   ├── utils.ts                   # Utilities, formatting, helpers
│   └── mockData.ts                # Comprehensive mock dataset
├── types/
│   └── index.ts                   # All TypeScript types
prisma/
└── schema.prisma                  # Full database schema
```

---

## User Roles & Permissions

| Role              | Create | Approve | Flag | Audit | System |
|-------------------|--------|---------|------|-------|--------|
| Super Admin       | ✅     | ✅      | ✅   | ✅    | ✅     |
| Governor          | ✅     | ✅      | ✅   | ✅    | ❌     |
| Governor's PA     | ✅     | ❌      | ✅   | ❌    | ❌     |
| Commissioner      | ✅     | ❌      | ✅   | ❌    | ❌     |
| Commissioner's PA | ❌     | ❌      | ❌   | ❌    | ❌     |
| Contractor        | ❌     | ❌      | ❌   | ❌    | ❌     |
| Auditor           | ❌     | ❌      | ✅   | ❌    | ❌     |
| LGA Officer       | ❌     | ❌      | ❌   | ❌    | ❌     |

---

## Project Lifecycle

```
PROPOSED → PENDING_APPROVAL → APPROVED / REJECTED
                                ↓
                         NOT_STARTED → ONGOING
                                         ↓
                              DELAYED / SUSPENDED
                                         ↓
                               INSPECTION (PASS/FAIL)
                                         ↓
                             COMPLETED → ARCHIVED
```

---

## Alert System

| Alert Level    | Trigger                          | Notifications              |
|----------------|----------------------------------|-----------------------------|
| 🟢 Green       | On track                         | None                        |
| 🟡 Yellow      | Nearing deadline                 | In-app                      |
| 🔴 Red         | Deadline exceeded                | App + Email                 |
| 🔴 Flashing    | 30+ days overdue                 | App + Email + SMS (Governor)|

---

## MVP Features (Phase 1 — Current)

- [x] Landing page with feature overview
- [x] Role-based authentication (6 roles)
- [x] 4-step contractor & official registration
- [x] Governor executive dashboard
- [x] Admin user management
- [x] Commissioner ministry dashboard
- [x] Contractor progress upload portal
- [x] All projects page (table + grid)
- [x] LGA performance dashboard (20 LGAs)
- [x] Alert system (Yellow/Red/Flashing Red)
- [x] Audit trail logging
- [x] PostgreSQL schema (Prisma)
- [x] REST API routes

## Phase 2 (Planned)

- [ ] GIS Map with Leaflet.js (live project pins)
- [ ] AI progress analysis (OpenAI Vision)
- [ ] GPS geo-tagging on uploads
- [ ] SMS alerts via Termii
- [ ] Whistleblower portal (anonymous)
- [ ] Contractor performance scoring
- [ ] Weekly/monthly automated reports (PDF)
- [ ] Public transparency portal

## Phase 3 (Planned)

- [ ] Flutter mobile app
- [ ] Drone footage upload & AI comparison
- [ ] Multi-state deployment
- [ ] Federal Government integration

---

## Security Features

- JWT session tokens (8-hour expiry)
- Two-factor authentication (TOTP, Phase 2)
- Role-based access control (RBAC)
- Complete audit trail (every action logged)
- Secure document upload (AWS S3 signed URLs)
- NIN + BVN verification for contractors
- HTTPS + 256-bit SSL encryption

---

## LGAs Covered (All 20 Ogun State LGAs)

Abeokuta North · Abeokuta South · Ado-Odo/Ota · Egbado North · Egbado South · Ewekoro · Ifo · Ijebu East · Ijebu North · Ijebu North East · Ijebu Ode · Ikenne · Imeko Afon · Ipokia · Obafemi Owode · Odeda · Odogbolu · Ogun Waterside · Remo North · Sagamu

---

## Revenue Model (Post-Adoption)

| Stream                  | Description                             |
|-------------------------|-----------------------------------------|
| Annual License Fee      | Per state government contract           |
| Monthly SaaS            | Cloud hosting + maintenance             |
| Training & Onboarding   | Per-department training sessions        |
| Feature Expansion       | AI modules, mobile app, drone           |
| State Expansion         | Replicate for all 36 states + FCT       |
| Federal Deployment      | FMWH, FERMA, RMAFC                     |

---

*Built by GovTrack Nigeria — Driving transparency and accountability in Nigerian governance.*
