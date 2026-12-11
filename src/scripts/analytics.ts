// Anonymous measurement for the owner: page views and 404s, clicks on contact and outbound links,
// the contact form's steps, FAQ questions opened, time on the page and in each section, how much
// of an article was read, and script errors. worker/index.ts stores them.
// No cookie and no visitor id. The first page of the visit and its source stay in sessionStorage
// (gone when the tab closes), so a sent form shows which page brought the visitor.
// Global Privacy Control turns it off. ?olcum=kapat turns it off on one device, ?olcum=ac back on.
// Runs on the live domain only: /olay exists only in the deployed Worker.

import { SITE_CONFIG } from "@/config/site";
import { linkBrand } from "@/lib/link-brand";

const LIVE_HOST = new URL(SITE_CONFIG.url).hostname;
const ENDPOINT = "/olay";
const OFF_KEY = "analytics-off";
const LANDING_KEY = "analytics-landing";
const MAX_SECONDS = 1800;
const MAX_ERRORS = 5;

type SiteEvent = { type: string; target: string; place: string; detail?: string; value?: number };

const params = new URLSearchParams(location.search);

function isOff() {
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) {
    return true;
  }
  try {
    if (params.get("olcum") === "kapat") localStorage.setItem(OFF_KEY, "1");
    if (params.get("olcum") === "ac") localStorage.removeItem(OFF_KEY);
    return localStorage.getItem(OFF_KEY) === "1";
  } catch {
    return false;
  }
}

const TURKISH: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  â: "a",
  î: "i",
  û: "u",
};

/** Lower-case ASCII only, the character set the Worker accepts */
const cleanText = (text: string, max = 120) =>
  text
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşüâîû]/g, (c) => TURKISH[c])
    .replace(/[^a-z0-9 ./:_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

/** A place name: letters, digits and hyphens */
const cleanPlace = (text: string) => cleanText(text, 40).replace(/[^a-z0-9-]/g, "-");

const cleanPath = (path: string) =>
  path
    .toLowerCase()
    .replace(/%[0-9a-f]{2}/g, "-")
    .replace(/[^a-z0-9/._-]/g, "-")
    .slice(0, 80) || "/";

/** utm_source when the link carries one, otherwise the previous site's host */
function sourceOf() {
  let raw = params.get("utm_source") ?? "";
  if (!raw && document.referrer) {
    try {
      raw = new URL(document.referrer).hostname;
    } catch {
      // Unreadable referrer
    }
  }
  raw = raw.toLowerCase().replace(/^www\./, "");
  if (!raw) return "direct";
  if (raw === location.hostname) return "internal";
  return raw.replace(/[^a-z0-9._-]/g, "").slice(0, 80) || "direct";
}

/** The page that started this visit. A reload or back/forward keeps the earlier one. */
function landingOf(page: string, source: string) {
  const navigation = performance.getEntriesByType("navigation")[0] as
    PerformanceNavigationTiming | undefined;
  try {
    const saved = JSON.parse(sessionStorage.getItem(LANDING_KEY) ?? "null");
    const isNewVisit = source !== "internal" && (navigation?.type ?? "navigate") === "navigate";
    if (saved && !isNewVisit) return saved as { page: string; source: string };
    const landing = { page, source };
    sessionStorage.setItem(LANDING_KEY, JSON.stringify(landing));
    return landing;
  } catch {
    return { page, source };
  }
}

/** Where on the page an element sits: a marked area, otherwise its section's id */
function placeOf(el: Element) {
  const marked = el.closest<HTMLElement>("[data-place]");
  if (marked?.dataset.place) return marked.dataset.place;
  if (el.closest("#mobile-menu")) return "menu";
  if (el.closest("#navbar")) return "navbar";
  if (el.closest("[data-contact-bar]")) return "contact-bar";
  if (el.closest("[data-cta-zone]")) return "closing-cta";
  if (el.closest("[data-hero-cta]")) return "hero";
  const section = el.closest<HTMLElement>("section[id]");
  if (section) return cleanPlace(section.id) || "page";
  if (el.closest("footer")) return "footer";
  return "page";
}

/** Contact links and links that leave the page; other internal links count as page views */
function clickOf(link: HTMLAnchorElement): Pick<SiteEvent, "target" | "detail"> | null {
  const href = link.getAttribute("href") ?? "";
  if (/^\/?#contact$/.test(href)) {
    return { target: "contact", detail: cleanText(link.dataset.contactSubject ?? "") };
  }
  const brand = linkBrand(link.href);
  if (brand === "email") return { target: "email" };
  let url: URL;
  try {
    url = new URL(link.href);
  } catch {
    return null;
  }
  if (url.host === location.host && brand !== "pdf") return null;
  // Play store pages differ only in their ?id=
  const app = brand === "google-play" ? url.searchParams.get("id") : null;
  const where =
    url.host === location.host ? url.pathname : url.host + (app ? `/${app}` : url.pathname);
  return { target: brand, detail: cleanText(where.replace(/^www\./, "")) };
}

function start() {
  const page = cleanPath(location.pathname);
  const source = sourceOf();
  const landing = landingOf(page, source);
  const common = {
    page,
    source,
    device: matchMedia("(pointer: coarse)").matches ? "mobile" : "desktop",
    landing: landing.page,
    landingSource: landing.source,
  };
  // The Worker takes at most 20 events per request
  const send = (events: SiteEvent[]) => {
    for (let i = 0; i < events.length; i += 20) {
      navigator.sendBeacon(
        ENDPOINT,
        JSON.stringify({ ...common, events: events.slice(i, i + 20) }),
      );
    }
  };

  const notFound = document.querySelector("main [data-not-found]") !== null;
  send([{ type: "view", target: notFound ? "not-found" : "page", place: "page" }]);

  const onClick = (event: MouseEvent) => {
    if (event.type === "auxclick" && event.button !== 1) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
    const click = link && clickOf(link);
    if (!link || !click) return;
    send([{ type: "click", ...click, place: placeOf(link) }]);
  };
  document.addEventListener("click", onClick, { capture: true });
  document.addEventListener("auxclick", onClick, { capture: true });

  // The form island reports its outcome with a contact:form event. Typing in a field is the start;
  // picking a topic is not.
  const form = document.querySelector<HTMLFormElement>("#contact form");
  const topic = () =>
    cleanPlace(
      form?.querySelector<HTMLInputElement>("input[name=topic]:checked")?.value ?? "project",
    );
  let started = false;
  form?.addEventListener("input", (event) => {
    const field = event.target;
    const typed =
      field instanceof HTMLTextAreaElement ||
      (field instanceof HTMLInputElement && field.type !== "radio");
    if (started || !typed) return;
    started = true;
    send([{ type: "form", target: "start", place: topic() }]);
  });
  window.addEventListener("contact:form", (event) => {
    const { step, reason } = (event as CustomEvent<{ step: string; reason?: string }>).detail;
    send([{ type: "form", target: step, place: topic(), detail: reason && cleanText(reason) }]);
  });
  // The browser's own checks (required, minlength, email format) stop a submit before the island
  // sees it. invalid fires once per failing field and doesn't bubble, so only the first is sent.
  let invalidSent = false;
  form?.addEventListener(
    "invalid",
    (event) => {
      const field = event.target as HTMLInputElement | HTMLTextAreaElement;
      if (invalidSent || !field.name) return;
      invalidSent = true;
      setTimeout(() => (invalidSent = false));
      const { valueMissing, typeMismatch, tooShort } = field.validity;
      const why = valueMissing ? "missing" : typeMismatch ? "format" : tooShort ? "short" : "other";
      send([
        {
          type: "form",
          target: "invalid",
          place: topic(),
          detail: cleanText(`${field.name}-${why}`),
        },
      ]);
    },
    { capture: true },
  );

  // toggle doesn't bubble, so it is caught on the way down
  document.addEventListener(
    "toggle",
    (event) => {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement) || !details.open) return;
      if (!details.hasAttribute("data-faq")) return;
      const question = details.querySelector("summary")?.textContent ?? "";
      send([{ type: "faq", target: "open", place: placeOf(details), detail: cleanText(question) }]);
    },
    { capture: true },
  );

  let errors = 0;
  const onError = (target: "script" | "promise", message: string) => {
    if (errors >= MAX_ERRORS) return;
    errors += 1;
    send([{ type: "error", target, place: "page", detail: cleanText(message) }]);
  };
  window.addEventListener("error", (event) => {
    // Extensions and other origins' scripts aren't the site's errors
    if (!event.filename || new URL(event.filename, location.href).origin !== location.origin) {
      return;
    }
    // The place first: a long message is cut at 120 characters
    const file = new URL(event.filename).pathname.split("/").pop() ?? "";
    onError("script", `${file}:${event.lineno} ${event.message}`);
  });
  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason as { message?: unknown; stack?: unknown } | undefined;
    // Only rejections raised in the site's own files; extensions run their scripts in the page too
    if (!String(reason?.stack ?? "").includes(`${location.origin}/`)) return;
    onError("promise", String(reason?.message ?? event.reason ?? ""));
  });

  // Time counts only while the tab is in front, and goes to the one section at the middle of the
  // screen. The article's read share is the furthest point its bottom edge reached.
  const sections = new Map<string, number>();
  let total = 0;
  let current: string | null = null;
  let last = performance.now();
  let visible = document.visibilityState === "visible";
  const tick = () => {
    const now = performance.now();
    if (visible) {
      total += now - last;
      if (current) sections.set(current, (sections.get(current) ?? 0) + now - last);
    }
    last = now;
  };
  const seconds = (ms: number) => Math.min(Math.round(ms / 1000), MAX_SECONDS);

  const observer = new IntersectionObserver(
    (entries) => {
      tick();
      for (const entry of entries) {
        const id = (entry.target as HTMLElement).id;
        if (entry.isIntersecting) current = id;
        else if (current === id) current = null;
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  for (const section of document.querySelectorAll("main section[id]")) observer.observe(section);

  const article = document.querySelector<HTMLElement>("[data-article]");
  let read = 0;
  let readSent = 0;
  let measuring = false;
  const measureRead = () => {
    measuring = false;
    if (!article) return;
    const box = article.getBoundingClientRect();
    const share = ((innerHeight - box.top) / box.height) * 100;
    read = Math.max(read, Math.min(100, Math.max(0, Math.round(share))));
  };
  if (article) {
    // A frame after load, as in motion.ts, so the measurement never forces the page's first layout
    requestAnimationFrame(() => setTimeout(measureRead));
    addEventListener(
      "scroll",
      () => {
        if (measuring) return;
        measuring = true;
        requestAnimationFrame(measureRead);
      },
      { passive: true },
    );
  }

  // Hiding the tab catches most exits (closing a tab on a phone included); pagehide covers a
  // navigation that doesn't hide it first. A flush sends what has added up and starts a new count,
  // and read shares go as increments, so a page view adds up to its furthest point.
  const flush = () => {
    tick();
    const events: SiteEvent[] = [];
    if (seconds(total) > 0) {
      events.push({ type: "time", target: "page", place: "page", value: seconds(total) });
    }
    for (const [id, ms] of sections) {
      const place = cleanPlace(id);
      if (seconds(ms) > 0 && place) {
        events.push({ type: "time", target: "section", place, value: seconds(ms) });
      }
    }
    if (read > readSent) {
      events.push({ type: "read", target: "article", place: "page", value: read - readSent });
      readSent = read;
    }
    send(events);
    total = 0;
    sections.clear();
  };
  document.addEventListener("visibilitychange", () => {
    tick();
    visible = document.visibilityState === "visible";
    if (!visible) flush();
  });
  addEventListener("pagehide", () => {
    flush();
    visible = false;
  });
  // Back from the back/forward cache: the same page view goes on
  addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    last = performance.now();
    visible = document.visibilityState === "visible";
  });
}

if (location.hostname === LIVE_HOST && "sendBeacon" in navigator && !isOff()) {
  // A page Chrome prepared in advance counts only once the visitor actually opens it
  if ((document as Document & { prerendering?: boolean }).prerendering) {
    document.addEventListener("prerenderingchange", start, { once: true });
  } else {
    start();
  }
}
