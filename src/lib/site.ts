/**
 * Where this site lives, and what every page inherits.
 *
 * Falls back to the dev port rather than a guessed domain — a wrong
 * `metadataBase` silently poisons every canonical URL and Open Graph image on
 * the site, and is close to invisible until somebody shares a link.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3100";

export const siteName = "Asher Wilson";
export const siteDescription = "Software Developer & Systems Designer";

/** Every route that should appear in the sitemap, in navigation order. */
export const routes = [
  "/",
  "/projects",
  "/writing",
  "/journal",
  "/notes",
  "/changelog",
  "/lab",
  "/experiments",
  "/design",
  "/archive",
  "/timeline",
  "/reading",
  "/shelf",
  "/music",
  "/photos",
  "/links",
  "/services",
  "/resume",
  "/about",
  "/now",
  "/uses",
  "/colophon",
  "/guestbook",
  "/contact",
] as const;
