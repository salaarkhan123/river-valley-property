-- Keep updated_at correct no matter what changes a row (app code, a script, a manual fix).
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
DROP TRIGGER IF EXISTS bookings_set_updated_at ON bookings;
--> statement-breakpoint
CREATE TRIGGER bookings_set_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
--> statement-breakpoint
-- Record every status change, so there is a history of who-moved-what-when to look back on.
CREATE OR REPLACE FUNCTION log_booking_status() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO booking_events (booking_id, from_status, to_status)
    VALUES (NEW.id, NULL, NEW.status);
  ELSIF NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO booking_events (booking_id, from_status, to_status)
    VALUES (NEW.id, OLD.status, NEW.status);
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
DROP TRIGGER IF EXISTS bookings_log_status ON bookings;
--> statement-breakpoint
CREATE TRIGGER bookings_log_status
  AFTER INSERT OR UPDATE OF status ON bookings
  FOR EACH ROW EXECUTE FUNCTION log_booking_status();
--> statement-breakpoint
-- Bookings made before this migration get their starting point recorded too.
INSERT INTO booking_events (booking_id, from_status, to_status, created_at)
SELECT b.id, NULL, b.status, b.created_at
FROM bookings b
WHERE NOT EXISTS (SELECT 1 FROM booking_events e WHERE e.booking_id = b.id);
