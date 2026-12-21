CREATE TABLE IF NOT EXISTS visit_totals (scope TEXT PRIMARY KEY CHECK(scope IN ('production','staging')), pageviews INTEGER NOT NULL DEFAULT 0);
INSERT OR IGNORE INTO visit_totals(scope,pageviews) SELECT scope, SUM(pageviews) FROM visit_minutes GROUP BY scope;
CREATE TRIGGER IF NOT EXISTS visit_total_insert AFTER INSERT ON visit_minutes BEGIN
  INSERT INTO visit_totals(scope,pageviews) VALUES(NEW.scope,NEW.pageviews) ON CONFLICT(scope) DO UPDATE SET pageviews=pageviews+NEW.pageviews;
END;
CREATE TRIGGER IF NOT EXISTS visit_total_update AFTER UPDATE OF pageviews ON visit_minutes BEGIN
  INSERT INTO visit_totals(scope,pageviews) VALUES(NEW.scope,NEW.pageviews-OLD.pageviews) ON CONFLICT(scope) DO UPDATE SET pageviews=pageviews+NEW.pageviews-OLD.pageviews;
END;
CREATE TABLE IF NOT EXISTS active_tabs(scope TEXT NOT NULL CHECK(scope IN ('production','staging')), tab_id TEXT NOT NULL, seen_at INTEGER NOT NULL, PRIMARY KEY(scope,tab_id));
CREATE INDEX IF NOT EXISTS active_tabs_scope_seen ON active_tabs(scope,seen_at);
