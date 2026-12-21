CREATE TABLE IF NOT EXISTS visit_minutes (scope TEXT NOT NULL CHECK(scope IN ('production','staging')), minute INTEGER NOT NULL, pageviews INTEGER NOT NULL DEFAULT 0, session_starts INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(scope,minute));
CREATE TABLE IF NOT EXISTS followers (platform TEXT PRIMARY KEY CHECK(platform IN ('facebook','instagram','tiktok')), count INTEGER NOT NULL CHECK(count>=0), updated_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS oauth_state (provider TEXT PRIMARY KEY,ciphertext TEXT NOT NULL,iv TEXT NOT NULL);
CREATE VIEW IF NOT EXISTS live_traffic AS SELECT scope, sum(CASE WHEN minute >= CAST(strftime('%s','now') AS INTEGER)/60-4 THEN pageviews ELSE 0 END) AS pageviews_last_5_minutes, sum(CASE WHEN minute >= CAST(strftime('%s','now') AS INTEGER)/60-59 THEN pageviews ELSE 0 END) AS pageviews_last_hour, sum(CASE WHEN minute >= CAST(strftime('%s','now') AS INTEGER)/60-59 THEN session_starts ELSE 0 END) AS estimated_session_starts_last_hour, sum(pageviews) AS retained_pageviews FROM visit_minutes GROUP BY scope;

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
