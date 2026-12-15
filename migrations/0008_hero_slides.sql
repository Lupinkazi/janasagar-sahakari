-- Do not convert inactive ads or old videos into published slides.
CREATE TABLE IF NOT EXISTS hero_slides (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image TEXT NOT NULL UNIQUE,
  alt TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS hero_slides_order ON hero_slides(position, id);
