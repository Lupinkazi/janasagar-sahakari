-- Ads shown in the home-page hero, between the navigation bar and the hero heading.
-- One active ad is shown at a time; `active` is kept exclusive by the admin actions.
CREATE TABLE ads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  media TEXT NOT NULL, -- /media/ads/... image or video file
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
  alt TEXT NOT NULL DEFAULT '',
  href TEXT NOT NULL DEFAULT '', -- optional click-through link
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  position INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  updated_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX ads_active_position ON ads (active, position, id);
