import type { NextConfig } from "next";

/**
 * Where QuickDash lives, as an origin.
 *
 * 🔴 Any site connecting to QuickDash needs this in CSP `connect-src`. Without
 * it the browser refuses the request before it is dispatched and the failure
 * surfaces as a bare `TypeError: Failed to fetch` — which reads exactly like the
 * API being down, and sends you debugging the wrong system. This belongs in the
 * QuickConnect setup instructions and currently is not there.
 */
const apiOrigin = new URL(
  process.env.NEXT_PUBLIC_QUICKDASH_API_URL ?? "https://api.quickdash.xyz",
).origin;

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next injects inline bootstrap scripts; `unsafe-inline` is required for them.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  // QuickDash serves uploaded media, so images may come from the API origin.
  `img-src 'self' blob: data: ${apiOrigin}`,
  "font-src 'self'",
  `connect-src 'self' ${apiOrigin}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  reactCompiler: true,

  // ⚠️ TEMPORARY, and it comes out the moment @quickengine/quick is on npm.
  //
  // The SDK is currently a pnpm `link:` to a sibling checkout, and Turbopack
  // will not follow a symlink that escapes the project root. Widening the root
  // makes the link resolvable for local development only. A published package
  // needs none of this — which is exactly why the link cannot ship.
  turbopack: {
    root: "/Users/ash/Desktop/Projects",
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
