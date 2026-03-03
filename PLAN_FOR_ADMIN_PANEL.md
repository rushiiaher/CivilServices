# Admin Panel — Civil Services Hub

A fully functional admin panel that gives the site owner control over all content sections of the website — without needing any external backend or database (for now). Content is stored in **JSON data files** that the public pages read from, making every admin action immediately visible on the live site.

---

## Architecture Overview

```
ADMIN PANEL (/admin/*)
     │
     │  reads/writes
     ▼
/data/*.json  (JSON data files — the single source of truth)
     │
     │  imported by
     ▼
PUBLIC PAGES (/blog, /pyq, /mock-test, etc.)
```

**Why JSON files instead of a database?**
- No Supabase integration yet — this gets us a fully working admin panel immediately
- Public pages already use hardcoded arrays — we just move those arrays into `.json` files
- When Supabase is added later, we simply swap the JSON reads for database queries
- Admin panel uses **Next.js API Routes** to write/update/delete JSON files server-side

> [!IMPORTANT]
> All admin routes will be protected by a simple **password-based session** stored in a cookie (`adminAuth=true`). A proper Supabase auth upgrade is planned for Phase 1 of the main system.

---

## Admin Panel UI Layout

```
/admin
├── Login page  (/admin/login)
└── Dashboard   (/admin/)
    └── Sidebar (persistent across all admin pages):
        ├── 🏠 Dashboard
        ├── 📚 Exams
        ├── 📝 PYQ
        ├── 📁 Study Materials
        ├── 🧪 Mock Tests
        ├── 📰 Current Affairs
        ├── ✍️  Blog
        ├── 🏆 Toppers Strategy
        ├── 🎥 Live Classes
        └── 📋 Applications (Apply)
```

### Design
- **Dark sidebar** (navy `#1e3a5f`) with active state highlight
- **Light content area** with card-based tables and forms
- **Consistent action buttons**: Add New (gold `#ffb606`), Edit (blue), Delete (red)
- **Toast notifications** on save/delete/error

---

## Proposed File Structure

```
next-site/
├── data/                           ← [NEW] JSON data files (source of truth)
│   ├── exams.json
│   ├── pyq.json
│   ├── study-materials.json
│   ├── mock-tests.json
│   ├── current-affairs.json
│   ├── blog.json
│   ├── toppers.json
│   ├── live-classes.json
│   └── applications.json
│
├── app/
│   ├── admin/                      ← [NEW] Admin panel pages
│   │   ├── layout.js               ← Admin layout (sidebar + topbar)
│   │   ├── login/page.js           ← Admin login page
│   │   ├── page.js                 ← Admin dashboard overview
│   │   ├── exams/page.js + new/ + [id]/edit/
│   │   ├── pyq/page.js + new/ + [id]/edit/
│   │   ├── study-materials/page.js + new/ + [id]/edit/
│   │   ├── mock-tests/page.js + new/ + [id]/edit/
│   │   ├── current-affairs/page.js + new/ + [id]/edit/
│   │   ├── blog/page.js + new/ + [id]/edit/
│   │   ├── toppers/page.js + new/ + [id]/edit/
│   │   ├── live-classes/page.js + new/ + [id]/edit/
│   │   └── applications/page.js + [id]/page.js
│   │
│   └── api/admin/                  ← [NEW] API Routes (server-side file writes)
│       ├── auth/route.js
│       ├── exams/route.js + [id]/route.js
│       ├── pyq/route.js + [id]/route.js
│       ├── study-materials/route.js + [id]/route.js
│       ├── mock-tests/route.js + [id]/route.js
│       ├── current-affairs/route.js + [id]/route.js
│       ├── blog/route.js + [id]/route.js
│       ├── toppers/route.js + [id]/route.js
│       ├── live-classes/route.js + [id]/route.js
│       └── applications/[id]/route.js
│
├── components/admin/               ← [NEW] Reusable admin components
│   ├── AdminSidebar.js
│   ├── AdminTopbar.js
│   ├── AdminTable.js
│   └── Toast.js
│
└── middleware.js                   ← [MODIFY] Protect /admin/* routes
```

---

## Module Breakdown

### 1. 🔐 Admin Login (`/admin/login`)
**Fields:** Password  
**Behavior:** Checks against `ADMIN_PASSWORD` env var → sets `adminAuth=true` cookie → redirects to `/admin`

---

### 2. 🏠 Dashboard (`/admin`)
Shows count cards: Blog Posts, PYQs, Study Materials, Mock Tests, Current Affairs, Toppers, Live Classes, Applications.

---

### 3. 📚 Exams Module
**Controls:** UPSC / MPSC / BPSC exam info pages  
**Data per exam:** `id, slug, title, bannerImage, overview, eligibility[], examPattern[], importantDates[], syllabusHighlights[]`  
**Affects:** `/exams/upsc`, `/exams/mpsc`, `/exams/bpsc`

---

### 4. 📝 PYQ Module
**Data per paper:** `id, title, subtitle, exam, year, type, paper, pdfUrl, solutionsAvailable, solutionPdfUrl`  
**Admin actions:** Add / Edit / Delete / Toggle solutions available  
**Affects:** `/pyq`

---

### 5. 📁 Study Materials Module
**Data:** `id, title, description, exam, subject, chapter, type, pdfUrl, fileSize, uploadDate, tags, difficulty`  
**Admin actions:** Add / Edit / Delete  
**Affects:** `/study-materials`

---

### 6. 🧪 Mock Tests Module
**Data:** `id, title, description, category, exam, totalQuestions, duration, difficulty, scheduledDate, isActive, pdfUrl`  
**Admin actions:** Add / Edit / Delete / Toggle active  
**Affects:** `/mock-test`

---

### 7. 📰 Current Affairs Module
**Data:** `id, title, summary, content, category, importance, publishDate, examRelevance, tags, isPublished`  
**Admin actions:** Add / Edit / Delete / Publish toggle  
**Affects:** `/current-affairs`

---

### 8. ✍️ Blog Module
**Data:** `id, title, slug, description, content, category, author, featuredImage, publishDate, month, isPublished, seoTitle, seoDescription`  
**Admin actions:** Add / Edit / Delete / Publish toggle  
**Affects:** `/blog`, `/blog/[id]`

---

### 9. 🏆 Toppers Strategy Module
**Data:** `id, name, rank, exam, year, image, summary, fullStrategy, optionalSubject, attempts, quote`  
**Admin actions:** Add / Edit / Delete  
**Affects:** `/toppers-strategy`, `/toppers-strategy/[id]`

---

### 10. 🎥 Live Classes Module
**Data:** `id, title, subject, faculty, exam, scheduledDate, scheduledTime, duration, platform, joinLink, isLive, recordingUrl, thumbnail`  
**Admin actions:** Add / Edit / Delete / Mark Live  
**Affects:** `/live-class` (currently "Coming Soon" — will become a real schedule page)

---

### 11. 📋 Applications Module
**Behavior:** Read-only view of coaching applications submitted via `/apply`.  
**Admin actions:** View detail / Update status (Submitted → Under Review → Shortlisted → Selected / Rejected) / Add notes  
**Affects:** `/apply` (form now writes to `applications.json` via API)

---

## Data Flow

```
1. Admin fills form → POST /api/admin/[section]
2. API route reads [section].json → appends/updates → writes back
3. Public page imports [section].json → renders updated content
```

---

## Middleware — Route Protection

`middleware.js` checks all `/admin/*` requests:
- Missing `adminAuth` cookie → redirect to `/admin/login`
- Cookie present → allow through

---

## Verification Plan

### Manual Testing (Browser)

After implementation, verify each section by:

1. **Login:** Visit `http://localhost:3000/admin/login`, enter password → redirects to dashboard
2. **Unauthenticated block:** Visit `/admin` without login → redirects to login page
3. **Blog CRUD:** Add post → check `/blog` → edit it → check update → delete → confirm gone
4. **PYQ CRUD:** Add paper → check `/pyq` with exam/year filter → confirm it appears
5. **Study Materials:** Add material → check `/study-materials`
6. **Mock Test toggle:** Add test with `isActive: false` → confirm it's hidden on `/mock-test`
7. **Current Affairs:** Add article → check `/current-affairs`
8. **Toppers:** Add topper → check `/toppers-strategy` card appears
9. **Live Class:** Add class → check `/live-class` (schedule should replace "Coming Soon")
10. **Application:** Submit coaching form on `/apply` → check `/admin/applications` for the entry → update status

### Build Check
```bash
cd "d:\Cano\proj17- Civil Services\next-site"
npm run build
```
Should complete with 0 errors.

---

## Implementation Order

1. `data/*.json` — seed with existing hardcoded data from all pages
2. `middleware.js` — route protection
3. Admin layout shell (`layout.js`, `AdminSidebar.js`, `AdminTopbar.js`)
4. Login page + auth API route
5. Dashboard page
6. Blog module (CRUD) — serves as reference
7. PYQ, Study Materials, Mock Tests, Current Affairs (same pattern)
8. Toppers, Live Classes, Exams
9. Applications (read + status update)
10. Update all public pages to import from JSON files instead of hardcoded arrays
