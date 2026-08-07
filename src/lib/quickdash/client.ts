import { createQuickConnect } from "@quickengine/quick/browser";

/**
 * The connection to QuickDash.
 *
 * Three env vars, and the names are a contract — QuickDash's Connect page
 * generates exactly these, so a site that renames them stops matching its own
 * setup instructions.
 */
const apiUrl = process.env.NEXT_PUBLIC_QUICKDASH_API_URL;
const workspaceId = process.env.NEXT_PUBLIC_QUICKDASH_WORKSPACE_ID;
const siteKey = process.env.NEXT_PUBLIC_QUICKDASH_SITE_KEY;

/**
 * Whether this build is connected at all.
 *
 * 🔴 Deliberately not a thrown error. An unconfigured site must still render —
 * from `defaults.ts` — because the honest order of operations is deploy first,
 * connect second: the production origin does not exist until after the first
 * deploy, so there is always a window where the site is live and unconnected.
 */
export const isConnected = Boolean(apiUrl && workspaceId && siteKey);

/**
 * A client for reading published content.
 *
 * ⚠️ Imported from `@quickengine/quick/browser`, never the package root — the
 * root pulls in webhook signature verification, which needs `node:crypto` and
 * has no business in a bundle.
 *
 * Used from server components. That is not a workaround: a server request sends
 * no `Origin` header, so the key's origin allowlist never applies, and content
 * therefore renders on preview deployments whose URLs were never registered.
 * Only genuinely browser-side calls (telemetry) need a registered origin.
 */
export function quickRead(revalidateSeconds = 60) {
  if (!isConnected) return null;

  return createQuickConnect({
    baseUrl: apiUrl as string,
    workspaceId: workspaceId as string,
    credential: { type: "site", key: siteKey as string },
    // The SDK takes any fetch. Handing it Next's lets content participate in
    // the data cache instead of hitting QuickDash on every render.
    fetcher: (input, init) =>
      fetch(input, { ...init, next: { revalidate: revalidateSeconds } }),
  });
}

/**
 * A browser client, for the one call that has to come from the browser.
 *
 * Page-view telemetry is what actually proves QuickConnect: it exercises the
 * origin allowlist, CSP `connect-src`, and the key itself, and it flips
 * `lastUsedAt` so the Connect page reports the site as connected.
 */
export function quickBrowser() {
  if (!isConnected) return null;

  return createQuickConnect({
    baseUrl: apiUrl as string,
    workspaceId: workspaceId as string,
    credential: { type: "site", key: siteKey as string },
  });
}
