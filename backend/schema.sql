PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS pathways(slug TEXT PRIMARY KEY, payload TEXT NOT NULL CHECK(json_valid(payload)));
CREATE TABLE IF NOT EXISTS careers(slug TEXT PRIMARY KEY, payload TEXT NOT NULL CHECK(json_valid(payload)));
CREATE TABLE IF NOT EXISTS colleges(slug TEXT PRIMARY KEY, payload TEXT NOT NULL CHECK(json_valid(payload)));
CREATE TABLE IF NOT EXISTS verifications(id TEXT PRIMARY KEY, token_hash TEXT UNIQUE NOT NULL, college_slug TEXT NOT NULL REFERENCES colleges(slug), program_id TEXT NOT NULL, expires_at INTEGER NOT NULL, revoked INTEGER NOT NULL DEFAULT 0 CHECK(revoked IN(0,1)));
CREATE TABLE IF NOT EXISTS reviews(id TEXT PRIMARY KEY, verification_id TEXT UNIQUE NOT NULL REFERENCES verifications(id), rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), body TEXT NOT NULL CHECK(length(body) BETWEEN 20 AND 500), status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN('pending','published','rejected','hidden')), created_at TEXT NOT NULL, moderated_at TEXT, reason TEXT);
CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY, action TEXT NOT NULL, entity_id TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS review_status ON reviews(status);
