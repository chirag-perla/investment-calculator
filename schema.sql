-- Creates the table that holds saved scenarios.
-- Each line inside the brackets is a column: its name, its type, and rules.
CREATE TABLE scenarios (
  id          SERIAL PRIMARY KEY,        -- 1, 2, 3... assigned automatically
  name        TEXT NOT NULL,             -- NOT NULL: this column can't be empty
  initial     DOUBLE PRECISION NOT NULL,
  monthly     DOUBLE PRECISION NOT NULL,
  rate        DOUBLE PRECISION NOT NULL,
  years       INTEGER NOT NULL,
  balance     DOUBLE PRECISION NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()  -- filled in with the current time
);
