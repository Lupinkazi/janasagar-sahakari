-- Only edited plans need rows; the original published rates remain the defaults.
CREATE TABLE IF NOT EXISTS plan_rates (
  plan_id TEXT PRIMARY KEY NOT NULL,
  rate TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1
);
