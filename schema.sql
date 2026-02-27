-- Counties (Tenants)
CREATE TABLE IF NOT EXISTS counties (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Users & Officers
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  county_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  role TEXT CHECK(role IN ('admin', 'officer', 'citizen')) NOT NULL,
  trust_points INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (county_id) REFERENCES counties(id)
);

-- Permits (SBP, Micro-permits)
CREATE TABLE IF NOT EXISTS permits (
  id TEXT PRIMARY KEY,
  county_id TEXT NOT NULL,
  business_name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  owner_phone TEXT NOT NULL,
  type TEXT CHECK(type IN ('yearly', 'monthly', 'weekly', 'daily')) NOT NULL,
  status TEXT CHECK(status IN ('active', 'expired', 'pending')) DEFAULT 'pending',
  expiry_date DATETIME NOT NULL,
  latitude REAL,
  longitude REAL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (county_id) REFERENCES counties(id)
);

-- Matatu Management
CREATE TABLE IF NOT EXISTS vehicles (
  id TEXT PRIMARY KEY,
  county_id TEXT NOT NULL,
  plate_number TEXT NOT NULL,
  sacco_name TEXT NOT NULL,
  owner_phone TEXT NOT NULL,
  levy_type TEXT CHECK(levy_type IN ('daily', 'monthly', 'seasonal')) NOT NULL,
  last_payment_date DATETIME,
  expiry_date DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (county_id) REFERENCES counties(id),
  UNIQUE(county_id, plate_number)
);

-- Waste Management
CREATE TABLE IF NOT EXISTS waste_reports (
  id TEXT PRIMARY KEY,
  county_id TEXT NOT NULL,
  reporter_id TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  description TEXT,
  image_url TEXT,
  status TEXT CHECK(status IN ('pending', 'assigned', 'cleared')) DEFAULT 'pending',
  assigned_to TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (county_id) REFERENCES counties(id),
  FOREIGN KEY (reporter_id) REFERENCES users(id),
  FOREIGN KEY (assigned_to) REFERENCES users(id)
);

-- Enforcement & Fines
CREATE TABLE IF NOT EXISTS enforcement_actions (
  id TEXT PRIMARY KEY,
  county_id TEXT NOT NULL,
  officer_id TEXT NOT NULL,
  type TEXT NOT NULL, -- e.g., 'illegal_dumping', 'parking', 'permit'
  description TEXT,
  fine_amount REAL NOT NULL,
  status TEXT CHECK(status IN ('unpaid', 'paid', 'disputed')) DEFAULT 'unpaid',
  evidence_url TEXT,
  latitude REAL,
  longitude REAL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (county_id) REFERENCES counties(id),
  FOREIGN KEY (officer_id) REFERENCES users(id)
);

-- Seed initial counties
INSERT INTO counties (id, name, slug) VALUES ('kisii-id', 'Kisii County', 'kisii');
INSERT INTO counties (id, name, slug) VALUES ('muranga-id', 'Murang\'a County', 'muranga');
