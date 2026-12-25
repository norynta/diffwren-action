ALTER TABLE plans DROP COLUMN price;
CREATE INDEX plans_owner_idx ON plans (owner_id);
