-- Federal RFP Radar — Database Schema
-- PostgreSQL (Railway) — 2026-04-03

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users (small government contractors)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  company_name VARCHAR(255),
  subscription_tier VARCHAR(20) DEFAULT 'trial'
    CHECK (subscription_tier IN ('trial', 'starter', 'pro', 'team', 'cancelled')),
  trial_ends_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '14 days'),
  stripe_customer_id VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_users_clerk_id ON users(clerk_id);

-- Contractor profiles (matching preferences)
CREATE TABLE contractor_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  -- NAICS codes they target
  naics_codes TEXT[] NOT NULL DEFAULT '{}',
  -- Small business certifications
  certifications TEXT[] DEFAULT '{}', -- ['8a', 'sdvosb', 'wosb', 'hubzone', 'vosb']
  -- Bid range
  min_contract_value INTEGER DEFAULT 25000, -- USD
  max_contract_value INTEGER DEFAULT 5000000,
  -- Keywords for matching
  keywords TEXT[] DEFAULT '{}',
  -- Set-aside preferences
  prefer_set_asides BOOLEAN DEFAULT TRUE,
  -- Alert settings
  min_score_for_alert INTEGER DEFAULT 60, -- only alert if score >= this
  alert_frequency VARCHAR(20) DEFAULT 'daily' CHECK (alert_frequency IN ('realtime', 'daily', 'weekly')),
  alert_email VARCHAR(255), -- can be different from account email
  -- Location preference
  states_of_interest TEXT[] DEFAULT '{}', -- e.g. ['TX', 'CA'] — empty = all states
  agencies_of_interest TEXT[] DEFAULT '{}', -- e.g. ['DoD', 'EPA'] — empty = all
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_contractor_profiles_user_id ON contractor_profiles(user_id);

-- Federal opportunities (pulled from SAM.gov etc.)
CREATE TABLE opportunities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  -- Source data
  source VARCHAR(50) NOT NULL, -- 'sam_gov', 'gsa_ebuy', 'agency_portal'
  source_id VARCHAR(255) UNIQUE NOT NULL, -- ID from source system
  notice_id VARCHAR(255),
  -- Basic info
  title TEXT NOT NULL,
  agency VARCHAR(255),
  sub_agency VARCHAR(255),
  office VARCHAR(255),
  -- Classification
  naics_code VARCHAR(10),
  naics_description TEXT,
  set_aside_type VARCHAR(100), -- 'Total Small Business', '8(a)', 'SDVOSB', etc.
  contract_type VARCHAR(100), -- 'Firm Fixed Price', 'Cost Plus', 'IDIQ', etc.
  -- Value
  estimated_value_min BIGINT,
  estimated_value_max BIGINT,
  -- Dates
  posted_date DATE,
  response_deadline TIMESTAMPTZ,
  award_date DATE,
  -- Description
  description TEXT,
  -- Links
  source_url TEXT,
  -- Status
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'awarded', 'cancelled')),
  -- Timestamps
  fetched_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_opportunities_naics ON opportunities(naics_code);
CREATE INDEX idx_opportunities_response_deadline ON opportunities(response_deadline);
CREATE INDEX idx_opportunities_status ON opportunities(status);
CREATE INDEX idx_opportunities_set_aside ON opportunities(set_aside_type);
CREATE INDEX idx_opportunities_source ON opportunities(source);

-- User-specific opportunity scores
CREATE TABLE opportunity_scores (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  opportunity_id UUID REFERENCES opportunities(id) ON DELETE CASCADE,
  -- AI scoring
  total_score INTEGER CHECK (total_score BETWEEN 0 AND 100),
  budget_score INTEGER, -- 0-25
  timeline_score INTEGER, -- 0-20
  fit_score INTEGER, -- 0-25
  win_prob_score INTEGER, -- 0-15
  effort_score INTEGER, -- 0-15
  -- AI analysis
  ai_summary TEXT,
  ai_recommendation TEXT, -- 'bid', 'monitor', 'skip'
  win_probability DECIMAL(5,2), -- 0-100%
  -- User actions
  user_status VARCHAR(20) DEFAULT 'new'
    CHECK (user_status IN ('new', 'reviewing', 'pursuing', 'submitted', 'won', 'lost', 'skipped')),
  user_notes TEXT,
  -- Alert
  alert_sent_at TIMESTAMPTZ,
  scored_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, opportunity_id)
);
CREATE INDEX idx_opp_scores_user_id ON opportunity_scores(user_id);
CREATE INDEX idx_opp_scores_total ON opportunity_scores(user_id, total_score DESC);

-- Digest log (track what was sent to whom)
CREATE TABLE digest_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  sent_at TIMESTAMPTZ DEFAULT NOW(),
  opportunity_count INTEGER,
  top_score INTEGER,
  email_to VARCHAR(255),
  resend_message_id VARCHAR(255)
);
CREATE INDEX idx_digest_log_user_id ON digest_log(user_id);

-- Subscriptions
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stripe_subscription_id VARCHAR(255),
  tier VARCHAR(20),
  status VARCHAR(20),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_subscriptions_user_id ON subscriptions(user_id);

-- Useful view: today's top opportunities per user
CREATE VIEW todays_top_opportunities AS
SELECT 
  os.user_id,
  o.title,
  o.agency,
  o.naics_code,
  o.set_aside_type,
  o.estimated_value_min,
  o.estimated_value_max,
  o.response_deadline,
  o.source_url,
  os.total_score,
  os.ai_recommendation,
  os.win_probability
FROM opportunity_scores os
JOIN opportunities o ON os.opportunity_id = o.id
WHERE os.total_score >= 60
  AND o.status = 'active'
  AND o.response_deadline > NOW()
  AND os.alert_sent_at IS NULL
ORDER BY os.user_id, os.total_score DESC;
