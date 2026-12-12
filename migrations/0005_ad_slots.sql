ALTER TABLE ads ADD COLUMN slot INTEGER NOT NULL DEFAULT 1 CHECK (slot IN (1, 2));
UPDATE ads SET active = 0 WHERE active = 1 AND id <> (
  SELECT id FROM ads WHERE active = 1 ORDER BY position, id LIMIT 1
);
CREATE UNIQUE INDEX ads_one_active_per_slot ON ads(slot) WHERE active = 1;
