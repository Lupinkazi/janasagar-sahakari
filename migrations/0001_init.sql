-- Notices: shown in the home-page carousel (title, summary, image) and on /notices
-- (summary + body as the long description, plus the details list).
CREATE TABLE notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '[]', -- JSON array of strings
  image TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX notices_position ON notices (position, id);

-- Gallery photos. Category slugs are fixed in lib/content/gallery-categories.ts.
CREATE TABLE gallery_photos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL CHECK (category IN ('anniversary', 'agm', 'more')),
  thumb TEXT NOT NULL,
  src_set TEXT NOT NULL,
  card_src_set TEXT NOT NULL,
  full TEXT NOT NULL,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX gallery_photos_category ON gallery_photos (category, position, id);

-- Admin sessions. Only the SHA-256 of the session token is stored, so a leaked
-- database row can't be replayed as a cookie.
CREATE TABLE admin_sessions (
  token_hash TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

-- Failed sign-in attempts per key (an IP address, or the global bucket).
CREATE TABLE login_attempts (
  key TEXT PRIMARY KEY,
  failures INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);
