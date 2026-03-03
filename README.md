# 🏛️ Civil Services Hub — Next.js Application

> A comprehensive digital ecosystem for civil services exam preparation, built with **Next.js 16** and **React 19**.

Civil Services Hub is a public-facing website and planned full-stack platform targeting aspirants preparing for **UPSC**, **MPSC**, and **BPSC** civil services examinations. The site provides study materials, mock tests, previous year questions, current affairs, topper strategies, and a free coaching application system — with a planned **Student Dashboard** and **Admin Panel** for complete ecosystem management.

---

## 🗺️ Project Status

| Layer | Status |
|---|---|
| Public Website (Frontend) | ✅ Live / In Progress |
| Student Authentication & Dashboard | 🔲 Planned (Phase 1–2) |
| Admin Dashboard | 🔲 Planned (Phase 3) |
| Backend / Database (Supabase) | 🔲 Planned |
| Notifications & Automation | 🔲 Planned |

---

## 📁 Current Project Structure

```
next-site/
├── app/
│   ├── about/                  # About the platform
│   ├── apply/                  # Free coaching application form
│   ├── blog/                   # Blog listing & detail pages
│   ├── current-affairs/        # Daily current affairs articles
│   ├── exams/
│   │   ├── upsc/               # UPSC exam information page
│   │   ├── mpsc/               # MPSC exam information page
│   │   └── bpsc/               # BPSC exam information page
│   ├── live-class/             # Live class schedule/info
│   ├── mock-test/              # Mock test listing page
│   ├── pyq/                    # Previous Year Questions page
│   ├── study-materials/        # Study material downloads
│   ├── toppers-strategy/       # Topper strategy & interviews
│   ├── globals.css             # Global stylesheet (all page styles)
│   ├── layout.js               # Root layout (Navbar + Footer)
│   └── page.js                 # Homepage
├── components/
│   ├── Navbar.js               # Top navigation bar
│   ├── Footer.js               # Site footer
│   ├── PageLayout.js           # Shared page wrapper
│   ├── Counter.js              # Animated stats counter
│   ├── CoachingForm.js         # Free coaching application form
│   ├── Breadcrumb.js           # Breadcrumb navigation
│   ├── DailyTestCalendar.js    # Mock test calendar UI
│   └── PaperCard.js            # PYQ paper card component
├── public/
│   └── images/                 # All site images & assets
├── plan.txt                    # Full platform system plan
├── SYSTEM_PLAN.md              # Comprehensive system design doc
├── MODULES.md                  # 20-module breakdown
├── DEVELOPMENT_PHASES.md       # Sprint-by-sprint development plan
└── package.json
```

---

## 🎯 What This Project Is

**Civil Services Hub** is a free preparation platform for Indian civil services examinations. The vision is a complete digital ecosystem with two interfaces:

### 👩‍🎓 Student Portal
- Browse study materials, PYQs, DPPs, and mock tests (available as guest)
- Register/login to get a **personalized dashboard** with performance tracking
- Track test history, subject-wise scores, streaks, and weak areas
- Bookmark content, download PDFs, and receive recommendations
- Apply for the **Free Coaching Programme** (income ≤ ₹8 lakh/year)

### 🛠️ Admin Panel
- Manage exam structure: UPSC → Stages → Subjects → Chapters
- Upload study materials, create mock tests (6 types), manage PYQs & DPPs
- Review free coaching applications end-to-end
- Manage users, send notifications, access analytics & reports

---

## 🌐 Public Pages (Currently Implemented)

| Route | Description |
|---|---|
| `/` | Homepage with hero, stats, exam info, offerings & coaching form |
| `/about` | About the Civil Services Hub platform |
| `/apply` | Free coaching programme application form |
| `/blog` | Blog listing and article detail pages |
| `/current-affairs` | Current affairs articles |
| `/exams/upsc` | UPSC exam guide |
| `/exams/mpsc` | MPSC exam guide |
| `/exams/bpsc` | BPSC exam guide |
| `/live-class` | Live class info |
| `/mock-test` | Mock test categories & calendar |
| `/pyq` | Previous Year Questions browser |
| `/study-materials` | Study material downloads |
| `/toppers-strategy` | Topper interviews & strategies |

---

## 🗂️ Planned System Modules (20 Modules)

| # | Module | Type |
|---|---|---|
| M1 | Authentication & User Management | Core |
| M2 | Exam Structure Management | Core |
| M3 | Question Bank System | Content |
| M4 | PYQ System | Content |
| M5 | DPP (Daily Practice Problems) | Content |
| M6 | Mock Test System (6 types) | Content |
| M7 | Study Materials Management | Content |
| M8 | Current Affairs System | Content |
| M9 | Blog System | Content |
| M10 | Free Coaching Application | UX |
| M11 | **Student Dashboard** | UX |
| M12 | **Admin Dashboard** | Admin |
| M13 | Performance Tracking & Analytics | UX |
| M14 | Search & Discovery | UX |
| M15 | Notification System | Supporting |
| M16 | File Storage & Management | Core |
| M17 | Security & Integrity | Supporting |
| M18 | Caching & Optimization | Supporting |
| M19 | Scheduled Jobs & Automation | Supporting |
| M20 | Reporting & Exports | Supporting |

---

## 🚀 Development Phases

### Phase 1 — Foundation & MVP
- Project setup, Supabase integration, DB schema
- Authentication (M1), Exam Structure (M2), File Storage (M16)
- Study Materials (M7), Current Affairs (M8), Blog (M9)
- Question Bank (M3)

### Phase 2 — Advanced Features
- PYQ System (M4), DPP System (M5), Mock Test System (M6)
- Performance Tracking (M13), Student Dashboard (M11)
- Free Coaching Application (M10)

### Phase 3 — Polish & Scale
- Admin Dashboard (M12)
- Search & Discovery (M14), Notification System (M15)
- Security & Integrity (M17), Reporting & Exports (M20)
- Performance optimization & production readiness

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Vanilla CSS |
| Planned Backend | Supabase (PostgreSQL + Auth + Storage) |
| Deployment | Vercel (planned) |
| Auth | Supabase Auth (email/password, role-based) |
| File Storage | Supabase Storage (PDFs, documents, images) |

---

## ⚡ Running the Project

### Development

```bash
cd next-site
npm install
npm run dev
```

Visit: `http://localhost:3000`

> **Note:** Turbopack is disabled (`set TURBOPACK=0`) for stable compatibility.

### Production Build

```bash
npm run build
npm start
```

---

## 🔐 Planned Authentication Roles

| Role | Access |
|---|---|
| **Guest** | All public pages, mock tests (no tracking), PDF downloads |
| **Student** | + Dashboard, performance analytics, bookmarks, coaching application |
| **Admin** | + Full content management, user management, analytics, settings |

---

## 🌱 Environment Variables

Create a `.env.local` file in the project root when backend is integrated:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

## 📄 Key Documentation Files

| File | Description |
|---|---|
| `plan.txt` | Full platform system plan (user flows, features, security) |
| `SYSTEM_PLAN.md` | Comprehensive system design (15 detailed sections) |
| `MODULES.md` | All 20 modules with sub-modules and feature lists |
| `DEVELOPMENT_PHASES.md` | Sprint-by-sprint tasks, file structures & testing checklists |

---

## 🤝 Support

For framework reference: [Next.js Documentation](https://nextjs.org/docs)  
For database & auth: [Supabase Documentation](https://supabase.com/docs)
