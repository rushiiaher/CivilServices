# CIVIL SERVICES HUB - TECH STACK MAPPING

## TECHNOLOGY STACK OVERVIEW
- **Frontend + Backend:** Next.js 14+ (App Router)
- **Database:** Supabase PostgreSQL
- **Authentication:** Supabase Auth
- **File Storage:** Supabase Storage
- **Search:** PostgreSQL Full Text Search
- **Caching:** Next.js ISR + React Cache
- **Jobs/Cron:** Supabase Edge Functions
- **Hosting:** Vercel
- **Email:** Resend / SendGrid
- **Analytics:** Vercel Analytics

---

## MODULE-TO-TECH MAPPING

### M1: AUTHENTICATION & USER MANAGEMENT
**Technologies:**
- **Supabase Auth** - Email/password, OAuth providers
- **Next.js Server Actions** - Registration, login, logout handlers
- **Supabase RLS** - Row Level Security for user data
- **PostgreSQL Tables:** `users`, `profiles`, `user_preferences`
- **Middleware** - Protected route handling

**Implementation:**
```
app/
├── api/auth/
│   ├── signup/route.ts
│   ├── login/route.ts
│   └── callback/route.ts
├── (auth)/
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── reset-password/page.tsx
└── middleware.ts

lib/
├── supabase/
│   ├── client.ts
│   ├── server.ts
│   └── middleware.ts
└── auth/
    ├── actions.ts
    └── utils.ts
```

---

### M2: EXAM STRUCTURE MANAGEMENT
**Technologies:**
- **PostgreSQL Tables:** `exams`, `stages`, `subjects`, `chapters`
- **Next.js Server Actions** - CRUD operations
- **Next.js ISR** - Cache exam structure pages
- **Supabase RLS** - Admin-only write access

**Database Schema:**
```sql
exams (id, name, code, description, created_at)
stages (id, exam_id, name, order, created_at)
subjects (id, stage_id, name, code, order, created_at)
chapters (id, subject_id, name, order, created_at)
```

**Implementation:**
```
app/
├── admin/exams/
│   ├── page.tsx
│   ├── [id]/edit/page.tsx
│   └── new/page.tsx
└── exams/
    └── [exam]/[stage]/[subject]/page.tsx

lib/
└── db/
    └── exams.ts (CRUD functions)
```

---

### M3: QUESTION BANK SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `questions`, `question_options`, `question_tags`
- **Next.js Server Actions** - Question CRUD
- **Supabase Storage** - Excel file uploads
- **SheetJS (xlsx)** - Excel parsing
- **PostgreSQL FTS** - Question search

**Database Schema:**
```sql
questions (id, question_text, explanation, difficulty, subject_id, chapter_id, year, exam_type, created_by, created_at)
question_options (id, question_id, option_text, is_correct, option_order)
question_tags (id, question_id, tag_name)
```

**Implementation:**
```
app/
├── admin/questions/
│   ├── page.tsx
│   ├── new/page.tsx
│   ├── bulk-upload/page.tsx
│   └── [id]/edit/page.tsx
└── api/
    └── questions/
        ├── bulk-import/route.ts
        └── search/route.ts

lib/
├── db/questions.ts
└── utils/excel-parser.ts
```

---

### M4: PYQ SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `pyq_papers`, `pyq_questions` (references questions table)
- **Supabase Storage** - PDF storage
- **Next.js ISR** - Cache PYQ pages
- **React PDF** - PDF viewer (optional)

**Database Schema:**
```sql
pyq_papers (id, exam_id, year, paper_name, pdf_url, created_at)
pyq_questions (id, pyq_paper_id, question_id)
```

**Implementation:**
```
app/
├── pyq/
│   ├── page.tsx
│   └── [id]/page.tsx
└── admin/pyq/
    ├── page.tsx
    └── upload/page.tsx

lib/
└── db/pyq.ts
```

---

### M5: DPP SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `dpps`, `dpp_questions`, `dpp_attempts`
- **Supabase Edge Functions** - Daily DPP release cron
- **Next.js Server Actions** - DPP attempt submission
- **PostgreSQL** - Streak calculation

**Database Schema:**
```sql
dpps (id, title, subject_id, chapter_id, release_date, time_limit, created_at)
dpp_questions (id, dpp_id, question_id, order)
dpp_attempts (id, dpp_id, user_id, started_at, submitted_at, score, time_taken)
dpp_attempt_answers (id, attempt_id, question_id, selected_option, is_correct)
user_streaks (id, user_id, current_streak, longest_streak, last_attempt_date)
```

**Implementation:**
```
app/
├── dpp/
│   ├── page.tsx (calendar view)
│   ├── [id]/page.tsx (attempt)
│   └── [id]/result/page.tsx
└── admin/dpp/
    ├── page.tsx
    └── create/page.tsx

supabase/functions/
└── daily-dpp-release/
    └── index.ts

lib/
└── db/dpp.ts
```

---

### M6: MOCK TEST SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `tests`, `test_questions`, `test_attempts`, `test_attempt_answers`
- **Next.js Server Actions** - Test submission
- **React State** - Test timer and navigation
- **PostgreSQL** - Result calculation and analytics

**Database Schema:**
```sql
tests (id, title, description, test_type, duration, total_questions, difficulty, created_at)
test_questions (id, test_id, question_id, order)
test_attempts (id, test_id, user_id, started_at, submitted_at, score, accuracy, time_taken)
test_attempt_answers (id, attempt_id, question_id, selected_option, is_correct, time_spent, marked_for_review)
```

**Implementation:**
```
app/
├── mock-test/
│   ├── page.tsx (test categories)
│   ├── [category]/page.tsx (test list)
│   ├── [category]/[id]/page.tsx (attempt)
│   └── [category]/[id]/result/page.tsx
└── admin/tests/
    ├── page.tsx
    └── create/page.tsx

components/
└── test/
    ├── TestInterface.tsx
    ├── QuestionNavigation.tsx
    └── Timer.tsx

lib/
└── db/tests.ts
```

---

### M7: STUDY MATERIALS MANAGEMENT
**Technologies:**
- **Supabase Storage** - PDF storage with buckets
- **PostgreSQL Tables:** `study_materials`, `material_downloads`, `bookmarks`
- **Next.js ISR** - Cache material pages
- **Supabase RLS** - File access control

**Database Schema:**
```sql
study_materials (id, title, description, exam_id, subject_id, chapter_id, file_url, file_size, upload_date, downloads_count)
material_downloads (id, material_id, user_id, downloaded_at)
bookmarks (id, user_id, material_id, bookmarked_at)
```

**Implementation:**
```
app/
├── study-materials/
│   ├── page.tsx
│   └── [id]/page.tsx
└── admin/study-materials/
    ├── page.tsx
    └── upload/page.tsx

lib/
├── db/materials.ts
└── storage/
    └── upload.ts
```

---

### M8: CURRENT AFFAIRS SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `current_affairs`, `ca_categories`, `ca_mcqs`
- **Next.js ISR** - Cache articles
- **Rich Text Editor** - Tiptap or Lexical
- **PostgreSQL FTS** - Article search

**Database Schema:**
```sql
current_affairs (id, title, content, category, importance, publish_date, created_at)
ca_categories (id, name, slug)
ca_mcqs (id, article_id, question_id)
```

**Implementation:**
```
app/
├── current-affairs/
│   ├── page.tsx
│   └── [id]/page.tsx
└── admin/current-affairs/
    ├── page.tsx
    └── create/page.tsx

components/
└── editor/
    └── RichTextEditor.tsx
```

---

### M9: BLOG SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `blogs`, `blog_categories`, `blog_tags`
- **Next.js ISR** - Cache blog pages
- **Rich Text Editor** - Tiptap
- **Supabase Storage** - Blog images

**Database Schema:**
```sql
blogs (id, title, slug, content, excerpt, featured_image, author_id, category_id, published_at, created_at)
blog_categories (id, name, slug)
blog_tags (id, blog_id, tag_name)
```

**Implementation:**
```
app/
├── blog/
│   ├── page.tsx
│   └── [slug]/page.tsx
└── admin/blog/
    ├── page.tsx
    └── create/page.tsx
```

---

### M10: FREE COACHING APPLICATION SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `applications`, `application_documents`, `application_status_history`
- **Supabase Storage** - Document uploads
- **Next.js Server Actions** - Application submission
- **Email Service** - Resend for notifications

**Database Schema:**
```sql
applications (id, user_id, status, course_interested, medium, optional_subject, attempt_status, family_income, submitted_at, reviewed_at, reviewed_by)
application_documents (id, application_id, document_type, file_url, uploaded_at)
application_status_history (id, application_id, old_status, new_status, changed_by, changed_at, notes)
```

**Implementation:**
```
app/
├── apply/page.tsx
├── application-status/page.tsx
└── admin/applications/
    ├── page.tsx
    └── [id]/review/page.tsx

lib/
├── db/applications.ts
└── email/
    └── templates.ts
```

---

### M11: STUDENT DASHBOARD
**Technologies:**
- **PostgreSQL Views** - Aggregated analytics
- **Next.js Server Components** - Dashboard data fetching
- **Chart.js / Recharts** - Performance charts
- **React Query** - Client-side data fetching

**Database Views:**
```sql
CREATE VIEW user_performance_summary AS ...
CREATE VIEW subject_wise_performance AS ...
CREATE VIEW test_history_summary AS ...
```

**Implementation:**
```
app/
└── dashboard/
    ├── page.tsx
    ├── performance/page.tsx
    ├── test-history/page.tsx
    ├── bookmarks/page.tsx
    └── profile/page.tsx

components/
└── dashboard/
    ├── PerformanceChart.tsx
    ├── SubjectBreakdown.tsx
    └── StreakDisplay.tsx

lib/
└── db/analytics.ts
```

---

### M12: ADMIN DASHBOARD
**Technologies:**
- **PostgreSQL Aggregations** - Admin metrics
- **Next.js Server Components** - Admin pages
- **Chart.js** - Analytics visualization
- **Supabase RLS** - Admin-only access

**Implementation:**
```
app/
└── admin/
    ├── page.tsx (overview)
    ├── users/page.tsx
    ├── content/page.tsx
    ├── analytics/page.tsx
    └── settings/page.tsx

middleware.ts (admin role check)

lib/
└── db/admin.ts
```

---

### M13: PERFORMANCE TRACKING & ANALYTICS
**Technologies:**
- **PostgreSQL** - Store all attempt data
- **PostgreSQL Functions** - Calculate analytics
- **Next.js Server Actions** - Record attempts
- **Materialized Views** - Pre-computed analytics

**Database Functions:**
```sql
calculate_percentile(user_id, test_id)
identify_weak_areas(user_id)
calculate_improvement_trend(user_id)
```

**Implementation:**
```
lib/
└── db/
    ├── analytics.ts
    └── performance.ts

supabase/migrations/
└── analytics_functions.sql
```

---

### M14: SEARCH & DISCOVERY
**Technologies:**
- **PostgreSQL Full Text Search** - Search implementation
- **Next.js Server Actions** - Search API
- **PostgreSQL Indexes** - GIN indexes for FTS
- **Recommendation Algorithm** - PostgreSQL queries

**Database Setup:**
```sql
ALTER TABLE study_materials ADD COLUMN search_vector tsvector;
CREATE INDEX idx_materials_search ON study_materials USING GIN(search_vector);
```

**Implementation:**
```
app/
└── search/
    └── page.tsx

lib/
└── search/
    ├── full-text-search.ts
    └── recommendations.ts
```

---

### M15: NOTIFICATION SYSTEM
**Technologies:**
- **PostgreSQL Tables:** `notifications`, `notification_preferences`
- **Resend / SendGrid** - Email delivery
- **Supabase Edge Functions** - Notification triggers
- **Server-Sent Events** - Real-time in-app notifications

**Database Schema:**
```sql
notifications (id, user_id, type, title, message, read, created_at)
notification_preferences (id, user_id, email_enabled, in_app_enabled, notification_types)
```

**Implementation:**
```
app/
└── api/
    └── notifications/
        ├── send/route.ts
        └── mark-read/route.ts

components/
└── NotificationCenter.tsx

lib/
├── email/sender.ts
└── db/notifications.ts

supabase/functions/
└── send-notification/
    └── index.ts
```

---

### M16: FILE STORAGE & MANAGEMENT
**Technologies:**
- **Supabase Storage** - File storage with buckets
- **Supabase RLS** - Access control policies
- **Next.js Server Actions** - Upload handlers
- **Sharp** - Image optimization

**Storage Buckets:**
```
- study-materials (PDFs)
- application-documents (user uploads)
- blog-images (blog media)
- profile-pictures (user avatars)
```

**Implementation:**
```
lib/
└── storage/
    ├── upload.ts
    ├── download.ts
    └── policies.ts

app/
└── api/
    └── upload/
        └── route.ts
```

---

### M17: SECURITY & INTEGRITY
**Technologies:**
- **Supabase RLS** - Database security
- **Next.js Middleware** - Route protection
- **Rate Limiting** - Upstash Redis or Vercel KV
- **Activity Logging** - PostgreSQL table

**Database Schema:**
```sql
activity_logs (id, user_id, action, resource, ip_address, user_agent, created_at)
blocked_users (id, user_id, reason, blocked_at, blocked_by)
```

**Implementation:**
```
middleware.ts (rate limiting, auth checks)

lib/
├── security/
│   ├── rate-limit.ts
│   ├── activity-logger.ts
│   └── test-integrity.ts
└── db/security.ts
```

---

### M18: CACHING & OPTIMIZATION
**Technologies:**
- **Next.js ISR** - Incremental Static Regeneration
- **React Cache** - Request deduplication
- **Vercel CDN** - Static asset delivery
- **Next/Image** - Image optimization

**Implementation:**
```
app/
└── (pages with ISR)
    ├── page.tsx (export const revalidate = 3600)
    └── [dynamic]/page.tsx (generateStaticParams)

next.config.js (image optimization config)

lib/
└── cache/
    └── utils.ts
```

---

### M19: SCHEDULED JOBS & AUTOMATION
**Technologies:**
- **Supabase Edge Functions** - Serverless functions
- **Cron Triggers** - Scheduled execution
- **PostgreSQL** - Job status tracking

**Jobs:**
```
1. Daily DPP Release (daily at 6 AM)
2. Weekly Analytics Aggregation (Sunday midnight)
3. Monthly Current Affairs Compilation (1st of month)
4. Inactive User Cleanup (monthly)
5. Test Reminder Notifications (daily)
```

**Implementation:**
```
supabase/functions/
├── daily-dpp-release/index.ts
├── weekly-analytics/index.ts
├── monthly-compilation/index.ts
└── cleanup-job/index.ts

Database:
scheduled_jobs (id, job_name, last_run, next_run, status)
```

---

### M20: REPORTING & EXPORTS
**Technologies:**
- **PostgreSQL Queries** - Data aggregation
- **CSV Export** - Papa Parse
- **PDF Generation** - jsPDF or Puppeteer
- **Next.js API Routes** - Export endpoints

**Implementation:**
```
app/
└── api/
    └── export/
        ├── users/route.ts
        ├── test-results/route.ts
        └── analytics/route.ts

lib/
└── export/
    ├── csv.ts
    └── pdf.ts
```

---

## SHARED UTILITIES & LIBRARIES

**Database Client:**
```typescript
lib/supabase/
├── client.ts (client-side)
├── server.ts (server-side)
└── admin.ts (service role)
```

**Common Types:**
```typescript
types/
├── database.types.ts (generated from Supabase)
├── user.types.ts
├── test.types.ts
└── content.types.ts
```

**Validation:**
```typescript
lib/validation/
├── auth.schema.ts (Zod schemas)
├── test.schema.ts
└── application.schema.ts
```

**API Helpers:**
```typescript
lib/api/
├── response.ts
├── error-handler.ts
└── middleware.ts
```

---

## ENVIRONMENT VARIABLES

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Email
RESEND_API_KEY=

# Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=

# App
NEXT_PUBLIC_APP_URL=
```

---

## DEPLOYMENT ARCHITECTURE

**Vercel (Frontend + API):**
- Next.js app deployment
- Serverless functions
- Edge middleware
- CDN for static assets

**Supabase (Backend):**
- PostgreSQL database
- Authentication service
- Storage buckets
- Edge Functions
- Real-time subscriptions

**External Services:**
- Resend/SendGrid (Email)
- Vercel Analytics (Monitoring)

---

This mapping ensures every module has clear technology assignments and implementation paths.
