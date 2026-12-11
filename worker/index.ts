// The site is static. This Worker only answers /olay (the site's own measurement, sent by
// src/scripts/analytics.ts), /csp-rapor (browsers' Content-Security-Policy violation reports) and
// /mesaj (the contact form, mailed to the owner's verified Email Routing address).
// run_worker_first in wrangler.json sends only those paths here; everything else, the 404 page
// included, is served by the assets directly. The ASSETS fallback below is a safety net.
// Rows go to Analytics Engine, which keeps them three months (queries: worker/queries.sql).
// No cookie, visitor id, IP or user agent is stored. The IP is only the rate limit's key.

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EVENTS: {
    writeDataPoint(point: { indexes?: string[]; blobs?: string[]; doubles?: number[] }): void;
  };
  LIMITER: RateLimit;
  CONTACT_LIMITER: RateLimit;
  EMAIL: {
    send(message: {
      from: { email: string; name: string };
      to: string;
      replyTo: { email: string; name: string };
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
}

type RateLimit = { limit(options: { key: string }): Promise<{ success: boolean }> };

type CfRequest = Request & { cf?: { city?: string; country?: string } };

const EVENT_PATH = "/olay";
const CSP_PATH = "/csp-rapor";
const CONTACT_PATH = "/mesaj";
const MAX_BODY = 16_384;
// Chrome sends a page's CSP reports in one request, about 1 KB each and up to 100 of them
const MAX_CSP_BODY = 131_072;
const MAX_EVENTS = 20;
const MAX_VALUE = 1800;

const TARGETS: Record<string, readonly string[]> = {
  view: ["page", "not-found"],
  click: [
    "contact",
    "email",
    "github",
    "pull-request",
    "npm",
    "react-native-directory",
    "google-play",
    "app-store",
    "bionluk",
    "pdf",
    "demo",
    "web",
  ],
  form: ["start", "sent", "mail-app", "failed", "invalid"],
  faq: ["open"],
  time: ["page", "section"],
  read: ["article"],
  error: ["script", "promise"],
};

// Not "Cubot": in-app browsers put the phone maker's name in the user agent
const BOT = /(?<!cu)bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview/i;
const PATTERN = {
  path: /^\/[a-z0-9/._-]{0,79}$/,
  source: /^[a-z0-9._-]{1,80}$/,
  place: /^[a-z0-9-]{1,40}$/,
  detail: /^[a-z0-9 ./:_-]{0,120}$/,
  device: /^(mobile|desktop)$/,
};

type SiteEvent = { type: string; target: string; place: string; detail: string; value: number };
type Batch = {
  page: string;
  source: string;
  device: string;
  landing: string;
  landingSource: string;
  events: SiteEvent[];
};

const isObject = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);
const matches = (x: unknown, pattern: RegExp): x is string =>
  typeof x === "string" && pattern.test(x);

/** Same rule as analytics.ts, so a CSP report's page reads like an event's */
const cleanPath = (path: string) =>
  path
    .toLowerCase()
    .replace(/%[0-9a-f]{2}/g, "-")
    .replace(/[^a-z0-9/._-]/g, "-")
    .slice(0, 80);

/** Accepts only the shape analytics.ts sends; one invalid value drops the whole batch */
function readBatch(body: string): Batch | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  if (!isObject(data)) return null;
  const { page, source, device, landing, landingSource, events } = data;
  if (!matches(page, PATTERN.path) || !matches(source, PATTERN.source)) return null;
  if (!matches(landing, PATTERN.path) || !matches(landingSource, PATTERN.source)) return null;
  if (!matches(device, PATTERN.device)) return null;
  if (!Array.isArray(events) || events.length === 0 || events.length > MAX_EVENTS) return null;

  const valid: SiteEvent[] = [];
  for (const event of events as unknown[]) {
    if (!isObject(event) || typeof event.type !== "string") return null;
    const targets = Object.hasOwn(TARGETS, event.type) ? TARGETS[event.type] : undefined;
    if (!targets || typeof event.target !== "string" || !targets.includes(event.target)) {
      return null;
    }
    const detail = event.detail ?? "";
    const value = event.value ?? 0;
    if (!matches(event.place, PATTERN.place) || !matches(detail, PATTERN.detail)) return null;
    if (typeof value !== "number" || !(value >= 0 && value <= MAX_VALUE)) return null;
    valid.push({ type: event.type, target: event.target, place: event.place, detail, value });
  }
  return { page, source, device, landing, landingSource, events: valid };
}

type Violation = {
  directive: string;
  page: string;
  blocked: string;
  disposition: string;
  count: number;
};

const EXTENSION = /^(chrome|moz|safari-web|ms-browser)-extension:/;

/** What was blocked, as a host or one of CSP's keywords (inline, eval, data...) */
function blockedName(blocked: string): string {
  if (!blocked.includes(":") || /^(data|blob|about):/.test(blocked)) {
    return blocked.split(":", 1)[0].toLowerCase();
  }
  try {
    return new URL(blocked).hostname;
  } catch {
    return "";
  }
}

/**
 * Both report formats: the Reporting API (report-to) and the older report-uri. Repeats of one
 * violation become a single row with their count, at most MAX_EVENTS rows per request.
 */
function readViolations(body: string, host: string): Violation[] {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return [];
  }
  const raw: Record<string, unknown>[] = [];
  if (Array.isArray(data)) {
    for (const report of data) {
      if (isObject(report) && report.type === "csp-violation" && isObject(report.body)) {
        const b = report.body;
        raw.push({
          document: b.documentURL,
          blocked: b.blockedURL,
          directive: b.effectiveDirective,
          disposition: b.disposition,
          source: b.sourceFile,
        });
      }
    }
  } else if (isObject(data) && isObject(data["csp-report"])) {
    const b = data["csp-report"];
    raw.push({
      document: b["document-uri"],
      blocked: b["blocked-uri"],
      directive: b["effective-directive"] ?? b["violated-directive"],
      disposition: b.disposition,
      source: b["source-file"],
    });
  }

  const violations = new Map<string, Violation>();
  for (const r of raw) {
    if (typeof r.document !== "string" || typeof r.directive !== "string") continue;
    const blocked = typeof r.blocked === "string" ? r.blocked : "";
    // Browser extensions inject their own code into every page; those reports aren't about the site
    if (EXTENSION.test(blocked) || (typeof r.source === "string" && EXTENSION.test(r.source))) {
      continue;
    }
    let page: URL;
    try {
      page = new URL(r.document);
    } catch {
      continue;
    }
    if (page.host !== host) continue;
    const name = blockedName(blocked);
    const directive = r.directive.split(" ")[0].toLowerCase();
    const path = cleanPath(page.pathname);
    if (!/^[a-z-]{1,40}$/.test(directive) || !PATTERN.path.test(path)) continue;
    if (!/^[a-z0-9.-]{0,120}$/.test(name)) continue;
    const disposition = r.disposition === "report" ? "report" : "enforce";
    const key = [directive, path, name, disposition].join(" ");
    const seen = violations.get(key);
    if (seen) seen.count += 1;
    else if (violations.size < MAX_EVENTS) {
      violations.set(key, { directive, page: path, blocked: name, disposition, count: 1 });
    }
  }
  return [...violations.values()];
}

// The only address the EMAIL binding may send to (allowed_destination_addresses in wrangler.json)
const INBOX = "mobilteknolojileri@gmail.com";
const SENDER = { email: "form@mobilteknolojileri.com", name: "Mobil Teknolojileri" };
const TOPICS: Record<string, string> = { project: "Yazılım projesi", support: "Android destek" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactMessage = {
  topic: string;
  name: string;
  email: string;
  model: string;
  message: string;
};

const field = (x: unknown) => (typeof x === "string" ? x.trim() : "");

/** Same limits as the form in src/features/contact; line breaks are kept only in the message */
function readMessage(body: string): ContactMessage | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  if (!isObject(data)) return null;
  const topic = field(data.topic);
  const name = field(data.name).replace(/\s+/g, " ");
  const email = field(data.email);
  const model = field(data.model).replace(/\s+/g, " ");
  const message = field(data.message).replace(/\r\n?/g, "\n");
  if (!Object.hasOwn(TOPICS, topic)) return null;
  if (name.length < 2 || name.length > 100) return null;
  if (email.length > 254 || !EMAIL.test(email)) return null;
  if (model.length > 80 || message.length < 10 || message.length > 2000) return null;
  return { topic, name, email, model: topic === "support" ? model : "", message };
}

const json = (status: number, data: Record<string, unknown>) =>
  Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });

async function handleContact(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.headers.get("Origin") !== url.origin) return json(403, { error: "origin" });
  if (BOT.test(request.headers.get("User-Agent") ?? "bot")) return json(403, { error: "bot" });
  const { success } = await env.CONTACT_LIMITER.limit({
    key: request.headers.get("CF-Connecting-IP") ?? "local",
  });
  if (!success) return json(429, { error: "rate" });

  const body = await request.text();
  const msg = body.length <= MAX_BODY ? readMessage(body) : null;
  if (!msg) return json(400, { error: "invalid" });

  const header = `Konu: ${TOPICS[msg.topic]}${msg.model ? `\nModel: ${msg.model}` : ""}`;
  try {
    await env.EMAIL.send({
      from: SENDER,
      to: INBOX,
      replyTo: { email: msg.email, name: msg.name },
      subject: `Yeni İletişim Formu - ${msg.name}`,
      text: `${header}\n\n${msg.message}\n\n${msg.name} <${msg.email}>`,
    });
  } catch (error) {
    // Only the code is logged, never the visitor's message or address
    const code = (error as { code?: unknown }).code;
    const reason =
      typeof code === "string" ? code : error instanceof Error ? error.name : "unknown";
    console.error("contact send failed", reason);
    return json(502, { error: reason });
  }
  return json(200, { ok: true });
}

const empty = (status: number, headers: Record<string, string> = {}) =>
  new Response(null, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", ...headers },
  });

export default {
  async fetch(request: CfRequest, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (![EVENT_PATH, CSP_PATH, CONTACT_PATH].includes(url.pathname)) {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") return empty(405, { Allow: "POST" });
    const maxBody = url.pathname === CSP_PATH ? MAX_CSP_BODY : MAX_BODY;
    const declared = Number(request.headers.get("Content-Length") ?? 0);
    if (declared > maxBody) return empty(413);
    if (url.pathname === CONTACT_PATH) return handleContact(request, env, url);
    const body = await request.text();
    if (body.length === 0 || body.length > maxBody) return empty(400);
    if (BOT.test(request.headers.get("User-Agent") ?? "bot")) return empty(204);

    // Over the limit the rows are dropped quietly: phones behind one carrier IP would otherwise
    // log errors to the console
    const { success } = await env.LIMITER.limit({
      key: request.headers.get("CF-Connecting-IP") ?? "local",
    });
    if (!success) return empty(204);

    const city = String(request.cf?.city ?? "");
    const country = String(request.cf?.country ?? "");

    if (url.pathname === CSP_PATH) {
      for (const v of readViolations(body, url.host)) {
        // Same column order as the events below, with the report count as the value
        env.EVENTS.writeDataPoint({
          indexes: ["csp"],
          blobs: [
            "csp",
            v.directive,
            v.page,
            v.disposition,
            "",
            "",
            city,
            country,
            "",
            "",
            v.blocked,
          ],
          doubles: [v.count],
        });
      }
      return empty(204);
    }

    // Keeps other sites' pages from sending events. A script outside a browser can still forge
    // the header; the rate limit and the checks below bound what it can write.
    if (request.headers.get("Origin") !== url.origin) return empty(403);
    const batch = readBatch(body);
    if (!batch) return empty(400);
    for (const e of batch.events) {
      env.EVENTS.writeDataPoint({
        indexes: [e.type],
        blobs: [
          e.type,
          e.target,
          batch.page,
          e.place,
          batch.source,
          batch.device,
          city,
          country,
          batch.landing,
          batch.landingSource,
          e.detail,
        ],
        doubles: [e.value],
      });
    }
    return empty(204);
  },
};
