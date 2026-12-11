-- Queries for the site's own measurement, run through the Analytics Engine SQL API
-- (POST /accounts/{account_id}/analytics_engine/sql, the query as a plain-text body).
-- Columns follow the writeDataPoint order in worker/index.ts:
--   blob1 type · blob2 target · blob3 page · blob4 place · blob5 source · blob6 device
--   blob7 city (approximate) · blob8 country · blob9 landing page · blob10 landing source
--   blob11 detail · double1 value (seconds, read percentage points, or a CSP report count)
-- Counts use SUM(_sample_interval), not COUNT, because Analytics Engine samples under load.
-- Rows are kept three months. Change '30' for another window. For a calendar month in Turkish
-- time use: timestamp >= toDateTime('2026-11-30 21:00:00') AND timestamp < toDateTime('2026-12-31 21:00:00')

-- Page views
SELECT blob3 AS page, SUM(_sample_interval) AS views
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'view' AND blob2 = 'page'
GROUP BY page ORDER BY views DESC;

-- Where visitors came from, on which device, from which city
SELECT blob5 AS source, blob6 AS device, blob7 AS city, blob8 AS country, SUM(_sample_interval) AS views
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'view' AND blob2 = 'page' AND blob5 != 'internal'
GROUP BY source, device, city, country ORDER BY views DESC;

-- Contact and outbound clicks: what, from which page and which part of it
SELECT blob2 AS target, blob3 AS page, blob4 AS place, blob11 AS detail, SUM(_sample_interval) AS clicks
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'click'
GROUP BY target, page, place, detail ORDER BY clicks DESC;

-- Contact form funnel by topic: start, invalid (with reason: the island's own check, or the field
-- and check the browser stopped, such as email-format), sent, failed (with the Worker's status and
-- error code, such as 502 e_delivery_failed, or typeerror for a dropped connection). mail-app
-- rows come from the EmailJS form before December 2026.
SELECT blob4 AS topic, blob2 AS step, blob11 AS reason, SUM(_sample_interval) AS times
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'form'
GROUP BY topic, step, reason ORDER BY topic, times DESC;

-- Which first page and source led to a message (sent, or handed to the mail app)
SELECT blob9 AS landing, blob10 AS landing_source, blob2 AS step, SUM(_sample_interval) AS messages
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'form' AND (blob2 = 'sent' OR blob2 = 'mail-app' OR blob2 = 'failed')
GROUP BY landing, landing_source, step ORDER BY messages DESC;

-- FAQ questions opened
SELECT blob3 AS page, blob11 AS question, SUM(_sample_interval) AS opened
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'faq'
GROUP BY page, question ORDER BY opened DESC;

-- Average time per page view (seconds) and average share of the article read (percent).
-- Both are summed per page and divided by its views, since one view can send several rows.
-- if() needs both branches of one type, so the weighted sums fall back to 0.0, not 0.
SELECT blob3 AS page,
  SUM(if(blob1 = 'view', _sample_interval, 0)) AS views,
  SUM(if(blob1 = 'time' AND blob2 = 'page', _sample_interval * double1, 0.0)) / SUM(if(blob1 = 'view', _sample_interval, 0)) AS avg_seconds,
  SUM(if(blob1 = 'read', _sample_interval * double1, 0.0)) / SUM(if(blob1 = 'view', _sample_interval, 0)) AS avg_read_percent
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND (blob1 = 'view' OR blob1 = 'time' OR blob1 = 'read') AND blob2 != 'not-found'
GROUP BY page HAVING views > 0 ORDER BY views DESC;

-- Sections where people spend their time
SELECT blob3 AS page, blob4 AS section, SUM(_sample_interval * double1) AS total_seconds
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'time' AND blob2 = 'section'
GROUP BY page, section ORDER BY total_seconds DESC;

-- Missing addresses (404) and the site that linked to them
SELECT blob3 AS path, blob5 AS source, SUM(_sample_interval) AS hits
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'view' AND blob2 = 'not-found'
GROUP BY path, source ORDER BY hits DESC;

-- Script errors on the site
SELECT blob2 AS kind, blob3 AS page, blob11 AS message, SUM(_sample_interval) AS times
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'error'
GROUP BY kind, page, message ORDER BY times DESC;

-- What the Content-Security-Policy blocked (blob4 is enforce or report)
SELECT blob2 AS directive, blob11 AS blocked, blob3 AS page, SUM(_sample_interval * double1) AS reports
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'csp'
GROUP BY directive, blocked, page ORDER BY reports DESC;

-- Views by hour of day, Turkish time
SELECT toHour(timestamp + INTERVAL '3' HOUR) AS hour, SUM(_sample_interval) AS views
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'view' AND blob2 = 'page'
GROUP BY hour ORDER BY hour;

-- Views by weekday, Turkish time (1 Monday, 7 Sunday)
SELECT toDayOfWeek(timestamp + INTERVAL '3' HOUR) AS weekday, SUM(_sample_interval) AS views
FROM mobilteknolojileri_events
WHERE timestamp > NOW() - INTERVAL '30' DAY AND blob1 = 'view' AND blob2 = 'page'
GROUP BY weekday ORDER BY weekday;
