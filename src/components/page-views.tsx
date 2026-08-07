"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { quickBrowser } from "@/lib/quickdash/client";

/**
 * Report page views to QuickDash.
 *
 * 🔴 This is the call that actually proves QuickConnect. Everything else the
 * site does reads content from a server component, where no `Origin` header is
 * sent and the key's allowlist is never consulted. This one runs in the browser,
 * so it exercises the origin lock, CSP `connect-src` and the key together — and
 * it writes `lastUsedAt`, which is what flips the Connect page to "Connected".
 *
 * Privacy-minimal by construction: the ids below are random per browser and per
 * tab, never derived from anything about the person, and the server hashes them
 * again on arrival. The path is sent without its query string.
 */

const VISITOR_KEY = "quickdash.visitorId";
const SESSION_KEY = "quickdash.sessionId";

/** A stable id for this browser, and one for this tab. Neither identifies anyone. */
function readOrCreate(storage: Storage, key: string): string {
  const existing = storage.getItem(key);
  if (existing) return existing;
  const created = crypto.randomUUID();
  storage.setItem(key, created);
  return created;
}

export default function PageViews() {
  const pathname = usePathname();

  useEffect(() => {
    const quick = quickBrowser();
    if (!quick) return;

    let visitorId: string;
    let sessionId: string;
    try {
      visitorId = readOrCreate(window.localStorage, VISITOR_KEY);
      sessionId = readOrCreate(window.sessionStorage, SESSION_KEY);
    } catch {
      // Storage can be denied outright. Telemetry is never worth an exception
      // that takes the page down with it.
      return;
    }

    quick.events
      .record({
        eventId: crypto.randomUUID(),
        siteKey: "portfolio",
        visitorId,
        sessionId,
        path: pathname,
        referrerHost: document.referrer
          ? new URL(document.referrer).host
          : null,
        occurredAt: new Date(),
      })
      .catch((error: unknown) => {
        // Logged, never surfaced. A blocked origin and a missing CSP entry both
        // land here, and both are worth seeing in the console while connecting.
        console.debug("[quickdash] page view not recorded:", error);
      });
  }, [pathname]);

  return null;
}
