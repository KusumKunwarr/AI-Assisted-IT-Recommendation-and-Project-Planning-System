-- ============================================================
--  SmartIT Advisor — PostgreSQL Schema
--  Project: AI-Assisted IT Consultation System (Nepal)
--  Author : SmartIT Advisor
-- ============================================================

-- ── EXTENSIONS ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── USERS ───────────────────────────────────────────────────
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name       VARCHAR(120)  NOT NULL,
    email           VARCHAR(180)  UNIQUE NOT NULL,
    phone           VARCHAR(20),
    company         VARCHAR(150),
    password_hash   TEXT          NOT NULL,
    role            VARCHAR(20)   NOT NULL DEFAULT 'user'
                        CHECK (role IN ('user', 'admin')),
    created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    last_login_at   TIMESTAMPTZ
);

-- ── CONSULTATIONS ────────────────────────────────────────────
--  One row per completed questionnaire submission
CREATE TABLE consultations (
    id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id             UUID          NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- Questionnaire answers
    business_type       VARCHAR(60),
    primary_goal        VARCHAR(80),
    budget_range        VARCHAR(40),
    features_selected   TEXT[],          -- e.g. ARRAY['Website','Payments','SEO']
    extra_context       TEXT,

    -- AI engine output (stored so admin can review)
    readiness_score     SMALLINT         CHECK (readiness_score BETWEEN 0 AND 100),
    recommended_service VARCHAR(150),
    estimated_cost_min  INTEGER,         -- NPR
    estimated_cost_max  INTEGER,         -- NPR
    estimated_weeks     SMALLINT,

    -- Metadata
    submitted_at        TIMESTAMPTZ      NOT NULL DEFAULT NOW(),
    ip_address          INET,
    user_agent          TEXT
);

-- ── ADMIN NOTES ──────────────────────────────────────────────
--  Agency staff can add notes / follow-up status per consultation
CREATE TABLE admin_notes (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    consultation_id   UUID         NOT NULL REFERENCES consultations(id) ON DELETE CASCADE,
    admin_id          UUID         NOT NULL REFERENCES users(id),
    note              TEXT         NOT NULL,
    status            VARCHAR(30)  NOT NULL DEFAULT 'new'
                          CHECK (status IN ('new','contacted','in_progress','converted','closed')),
    created_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── INDEXES ──────────────────────────────────────────────────
CREATE INDEX idx_consultations_user        ON consultations(user_id);
CREATE INDEX idx_consultations_submitted   ON consultations(submitted_at DESC);
CREATE INDEX idx_consultations_business    ON consultations(business_type);
CREATE INDEX idx_consultations_score       ON consultations(readiness_score DESC);
CREATE INDEX idx_admin_notes_consultation  ON admin_notes(consultation_id);

-- ── SEED: DEFAULT ADMIN ACCOUNT ─────────────────────────────
--  Password: admin123  (bcrypt hash — replace before production)
INSERT INTO users (full_name, email, phone, company, password_hash, role)
VALUES (
    'Admin',
    'admin@smartit.com',
    '+977-9800000000',
    'SmartIT Advisor',
    '$2b$10$examplehashreplacewithrealbcrypthash',
    'admin'
);

-- ── SEED: SAMPLE USERS & CONSULTATIONS (demo data) ──────────
INSERT INTO users (full_name, email, phone, company, password_hash, role) VALUES
('Aarav Sharma',    'aarav@gmail.com',    '+977-9841234567', 'Sharma Traders',      '$2b$10$demo', 'user'),
('Priya Thapa',     'priya@gmail.com',    '+977-9851234567', 'Thapa Boutique',       '$2b$10$demo', 'user'),
('Bikash Rai',      'bikash@gmail.com',   '+977-9861234567', 'Rai Enterprises',      '$2b$10$demo', 'user'),
('Sunita Karki',    'sunita@gmail.com',   '+977-9871234567', 'Karki Hospital',       '$2b$10$demo', 'user'),
('Roshan Gurung',   'roshan@gmail.com',   '+977-9881234567', 'Gurung Tech Startup',  '$2b$10$demo', 'user'),
('Anita Shrestha',  'anita@gmail.com',    '+977-9891234567', 'Shrestha Restaurant',  '$2b$10$demo', 'user'),
('Dev Poudel',      'dev@gmail.com',      '+977-9812345678', 'Poudel Academy',       '$2b$10$demo', 'user'),
('Mina Tamang',     'mina@gmail.com',     '+977-9822345678', 'Tamang Salon',         '$2b$10$demo', 'user');

INSERT INTO consultations
    (user_id, business_type, primary_goal, budget_range, features_selected, extra_context,
     readiness_score, recommended_service, estimated_cost_min, estimated_cost_max, estimated_weeks)
SELECT id, 'E-commerce',  'Increase Sales',      '$5k – $15k',   ARRAY['Website','Payments','SEO'],              'Need Nepali language support',    75, 'E-Commerce Web Platform',              700000,  2100000, 10 FROM users WHERE email='aarav@gmail.com'  UNION ALL
SELECT id, 'Salon',       'Online Presence',     'Under $5k',    ARRAY['Website','Mobile App'],                  'Instagram integration needed',    55, 'Salon Management & Booking Platform',  550000,  700000,  6  FROM users WHERE email='priya@gmail.com'  UNION ALL
SELECT id, 'Startup',     'Automation',          '$15k – $50k',  ARRAY['Website','AI Chatbot','Dashboard','Cloud Hosting'], 'B2B SaaS product idea', 85, 'MVP Digital Product Development',      2100000, 7000000, 16 FROM users WHERE email='bikash@gmail.com' UNION ALL
SELECT id, 'Healthcare',  'Customer Engagement', '$5k – $15k',   ARRAY['Website','Dashboard','Payments'],        'HIPAA compliance required',       80, 'Healthcare Digital Platform',          700000,  2100000, 10 FROM users WHERE email='sunita@gmail.com' UNION ALL
SELECT id, 'Startup',     'Mobile App',          'Flexible',     ARRAY['Mobile App','AI Chatbot','Payments','Cloud Hosting'], 'React Native preferred', 70, 'MVP Digital Product Development',     2100000, 7000000, 12 FROM users WHERE email='roshan@gmail.com' UNION ALL
SELECT id, 'Restaurant',  'Increase Sales',      'Under $5k',    ARRAY['Website','Payments'],                    'Foodmandu integration wanted',    60, 'Restaurant Digital Ordering System',   550000,  700000,  6  FROM users WHERE email='anita@gmail.com'  UNION ALL
SELECT id, 'Education',   'Brand Growth',        '$5k – $15k',   ARRAY['Website','Mobile App','SEO'],            'Nepali & English bilingual site',  65, 'EdTech Learning Management System',    700000,  2100000, 10 FROM users WHERE email='dev@gmail.com'   UNION ALL
SELECT id, 'Salon',       'Brand Growth',        'Under $5k',    ARRAY['Website','SEO'],                         'Need online booking system',      50, 'Salon Management & Booking Platform',  550000,  700000,  6  FROM users WHERE email='mina@gmail.com';