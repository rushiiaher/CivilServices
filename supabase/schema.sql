-- ============================================================
-- Civil Services Hub — Supabase (PostgreSQL) Schema
-- Run this entire file in: Supabase → SQL Editor → Run
-- ============================================================

-- ─────────────────────────────────
-- 1. BLOG POSTS
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS blog (
  id            BIGSERIAL PRIMARY KEY,
  title         TEXT NOT NULL,
  slug          TEXT,
  description   TEXT,
  content       TEXT,
  category      TEXT,
  author        TEXT DEFAULT 'Civil Services Hub',
  author_bio    TEXT,
  featured_image TEXT,
  publish_date  TEXT,
  month         TEXT,
  is_published  BOOLEAN DEFAULT TRUE,
  seo_title     TEXT,
  seo_description TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 2. PREVIOUS YEAR QUESTIONS (PYQ)
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS pyq (
  id                  BIGSERIAL PRIMARY KEY,
  title               TEXT NOT NULL,
  subtitle            TEXT,
  exam                TEXT NOT NULL,   -- UPSC / MPSC / BPSC
  year                TEXT NOT NULL,
  type                TEXT,            -- Prelims / Mains
  paper               TEXT,
  pdf_url             TEXT,
  solutions_available BOOLEAN DEFAULT FALSE,
  solution_pdf_url    TEXT,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 3. STUDY MATERIALS
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS study_materials (
  id          BIGSERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  exam        TEXT,
  subject     TEXT,
  chapter     TEXT,
  type        TEXT,       -- PDF / Notes / Mind Map / Video
  pdf_url     TEXT,
  file_size   TEXT,
  upload_date DATE,
  tags        TEXT,
  difficulty  TEXT,       -- Easy / Medium / Hard
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 4. MOCK TESTS
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS mock_tests (
  id               BIGSERIAL PRIMARY KEY,
  title            TEXT NOT NULL,
  description      TEXT,
  category         TEXT,    -- Daily / Subject-wise / Full-Length / CSAT / Current Affairs / NCERT
  exam             TEXT,
  total_questions  INTEGER DEFAULT 0,
  duration         INTEGER DEFAULT 60,   -- minutes
  difficulty       TEXT,
  scheduled_date   DATE,
  is_active        BOOLEAN DEFAULT TRUE,
  pdf_url          TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 5. CURRENT AFFAIRS
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS current_affairs (
  id              BIGSERIAL PRIMARY KEY,
  title           TEXT NOT NULL,
  summary         TEXT,
  content         TEXT,
  category        TEXT,    -- Polity / Economy / International / Environment / Science & Tech
  importance      TEXT,    -- High / Medium / Low
  publish_date    DATE,
  exam_relevance  TEXT,    -- All / UPSC / MPSC / BPSC
  tags            TEXT,
  is_published    BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 6. TOPPERS STRATEGY
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS toppers (
  id               BIGSERIAL PRIMARY KEY,
  name             TEXT NOT NULL,
  rank             TEXT,
  exam             TEXT NOT NULL,   -- UPSC / MPSC / BPSC
  year             TEXT,
  image            TEXT,
  summary          TEXT,
  full_strategy    TEXT,
  optional_subject TEXT,
  attempts         INTEGER DEFAULT 1,
  quote            TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 7. LIVE CLASSES
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS live_classes (
  id               BIGSERIAL PRIMARY KEY,
  title            TEXT NOT NULL,
  description      TEXT,
  subject          TEXT,
  faculty          TEXT,
  faculty_bio      TEXT,
  exam             TEXT,
  scheduled_date   DATE,
  scheduled_time   TEXT,
  duration         INTEGER DEFAULT 60,   -- minutes
  platform         TEXT,   -- YouTube / Zoom / Google Meet
  join_link        TEXT,
  status           TEXT DEFAULT 'upcoming',   -- upcoming / live / completed
  recording_url    TEXT,
  thumbnail        TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 8. EXAMS (UPSC / MPSC / BPSC)
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS exams (
  id                   BIGSERIAL PRIMARY KEY,
  slug                 TEXT UNIQUE NOT NULL,   -- upsc / mpsc / bpsc
  title                TEXT NOT NULL,
  banner_image         TEXT,
  overview             TEXT,
  eligibility          JSONB DEFAULT '[]',
  exam_pattern         JSONB DEFAULT '[]',
  important_dates      JSONB DEFAULT '[]',
  syllabus_highlights  JSONB DEFAULT '[]',
  created_at           TIMESTAMPTZ DEFAULT NOW(),
  updated_at           TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────
-- 9. COACHING APPLICATIONS
-- ─────────────────────────────────
CREATE TABLE IF NOT EXISTS applications (
  id                    BIGSERIAL PRIMARY KEY,
  applicant_name        TEXT,
  email                 TEXT,
  phone                 TEXT,
  dob                   TEXT,
  gender                TEXT,
  category              TEXT,
  qualification         TEXT,
  stream                TEXT,
  year_of_passing       TEXT,
  address               TEXT,
  district              TEXT,
  state                 TEXT,
  target_exam           TEXT,
  optional_subject      TEXT,
  medium                TEXT,
  annual_family_income  TEXT,
  statement_of_purpose  TEXT,
  status                TEXT DEFAULT 'Submitted',
  review_notes          TEXT,
  submitted_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- SEED DATA — Exams (UPSC / MPSC / BPSC)
-- ============================================================
INSERT INTO exams (slug, title, banner_image, overview, eligibility, syllabus_highlights)
VALUES
  ('upsc', 'UPSC Civil Services Examination', '/images/CS1.jpg',
   'The Union Public Service Commission (UPSC) Civil Services Examination is one of the most prestigious competitive examinations in India.',
   '["Indian Citizen", "Age: 21-32 years", "Bachelor degree required", "Max 6 attempts (General)"]',
   '["History of India", "Indian and World Geography", "Indian Polity and Governance", "Economic and Social Development", "Environmental Ecology", "General Science"]'
  ),
  ('mpsc', 'MPSC State Services Examination', '/images/CS1.jpg',
   'The Maharashtra Public Service Commission (MPSC) conducts the State Services Examination for Class I and Class II posts.',
   '["Indian Citizen and Maharashtra domicile", "Age: 19-38 years", "Bachelor degree required", "Marathi proficiency required"]',
   '["Maharashtra History and Culture", "Maharashtra Geography", "Indian Constitution", "Maharashtra Economy", "Current Affairs", "Marathi Language"]'
  ),
  ('bpsc', 'BPSC Combined Competitive Examination', '/images/CS1.jpg',
   'The Bihar Public Service Commission (BPSC) conducts the Combined Competitive Examination for Bihar state services.',
   '["Indian Citizen and Bihar domicile", "Age: 20-37 years", "Bachelor degree required", "Hindi proficiency required"]',
   '["Bihar History and Culture", "Bihar Geography", "Indian Polity", "General Science", "Current Affairs", "General Hindi"]'
  )
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- Enable Row Level Security (RLS) — but allow all for now
-- (You can tighten these policies later with auth)
-- ============================================================
ALTER TABLE blog             ENABLE ROW LEVEL SECURITY;
ALTER TABLE pyq              ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_materials  ENABLE ROW LEVEL SECURITY;
ALTER TABLE mock_tests       ENABLE ROW LEVEL SECURITY;
ALTER TABLE current_affairs  ENABLE ROW LEVEL SECURITY;
ALTER TABLE toppers          ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_classes     ENABLE ROW LEVEL SECURITY;
ALTER TABLE exams            ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications     ENABLE ROW LEVEL SECURITY;

-- Allow all operations for now (service_role bypasses RLS anyway)
CREATE POLICY "Allow all for authenticated" ON blog             FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON pyq              FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON study_materials  FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON mock_tests       FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON current_affairs  FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON toppers          FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON live_classes     FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON exams            FOR ALL USING (true);
CREATE POLICY "Allow all for authenticated" ON applications     FOR ALL USING (true);
