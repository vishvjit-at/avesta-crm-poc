-- ============================================================
--  Avesta CRM — PostgreSQL Schema
-- ============================================================

-- ── ENUMS ────────────────────────────────────────────────────

CREATE TYPE business_type AS ENUM (
  'Wholesalers',
  'Distributors',
  'Dealers',
  'Retailers',
  'Interior Designers',
  'Channel Partners',
  'Builders'
);

CREATE TYPE market_type AS ENUM (
  'Domestic',
  'International'
);

CREATE TYPE lead_source AS ENUM (
  'Trade Show',
  'Website Inbound',
  'Referral',
  'Cold Outbound'
);

CREATE TYPE lead_stage AS ENUM (
  'Initial',
  'Quotation',
  'Closed / Converted'
);

-- ── OWNERS ───────────────────────────────────────────────────
-- Sales reps who own contacts and leads.

CREATE TABLE owners (
  id         SERIAL        PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  role       VARCHAR(100),
  email      VARCHAR(255)  UNIQUE,
  revenue    NUMERIC(15,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- ── CONTACTS ─────────────────────────────────────────────────
-- B2B company contacts in the sales directory.

CREATE TABLE contacts (
  id         SERIAL        PRIMARY KEY,
  name       VARCHAR(150)  NOT NULL,
  position   VARCHAR(150),
  company    VARCHAR(200)  NOT NULL,
  email      VARCHAR(255)  UNIQUE,
  phone      VARCHAR(50),
  type       business_type NOT NULL,
  market     market_type   NOT NULL DEFAULT 'Domestic',
  source     lead_source,
  city       VARCHAR(100),
  state      VARCHAR(100),
  country    VARCHAR(100),
  owner_id   INT           REFERENCES owners(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_contacts_owner    ON contacts(owner_id);
CREATE INDEX idx_contacts_type     ON contacts(type);
CREATE INDEX idx_contacts_market   ON contacts(market);
CREATE INDEX idx_contacts_country  ON contacts(country);

-- ── LEADS ────────────────────────────────────────────────────
-- Sales opportunities, each linked to a contact and an owner.

CREATE TABLE leads (
  id          SERIAL        PRIMARY KEY,
  contact_id  INT           NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  owner_id    INT           REFERENCES owners(id) ON DELETE SET NULL,
  title       VARCHAR(255)  NOT NULL,
  description TEXT,
  stage       lead_stage    NOT NULL DEFAULT 'Initial',
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leads_contact ON leads(contact_id);
CREATE INDEX idx_leads_owner   ON leads(owner_id);
CREATE INDEX idx_leads_stage   ON leads(stage);

-- ── AUTO-UPDATE updated_at ───────────────────────────────────

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_owners_updated_at
  BEFORE UPDATE ON owners
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_contacts_updated_at
  BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
