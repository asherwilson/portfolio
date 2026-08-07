/**
 * The shape of everything this site lets QuickDash manage.
 *
 * One declaration drives three things: the manifest we register with the
 * workspace, the seed values we push on first run, and the types the pages read.
 * Adding a slot means adding a key here — `manifest.ts` and `defaults.ts` are
 * both keyed by `keyof ContentShape`, so the compiler refuses to let them drift.
 */

export type Project = {
  number: string;
  title: string;
  description: string;
  stack: string[];
  /** Optional. The "View project" link is omitted entirely when absent. */
  url?: string;
};

export type JournalEntry = {
  date: string;
  title: string;
  body: string;
};

/** A prose block with a heading — the repeating unit of /about, /now, /colophon. */
export type ProseSection = {
  heading: string;
  paragraphs: string[];
};

export type SocialLink = {
  label: string;
  url: string;
};

export type GuestbookEntry = {
  message: string;
  author: string;
};

/**
 * Every editable slot on the site.
 *
 * Keys are dotted for grouping only — QuickDash treats them as opaque strings
 * and nothing parses the dots. The convention is `<page>.<thing>`, with page
 * chrome (`eyebrow`, `heading`, `intro`) alongside the page's collection, so a
 * whole page is editable rather than just its list.
 */
export type ContentShape = {
  // Site-wide
  "site.footer.bio": string;
  "site.social": SocialLink[];

  // Home
  "home.hero.name": string;
  "home.hero.tagline": string;
  "home.profile.image": string;

  // Projects
  "projects.eyebrow": string;
  "projects.heading": string;
  "projects.intro": string;
  "projects.items": Project[];

  // Journal
  "journal.eyebrow": string;
  "journal.heading": string;
  "journal.intro": string;
  "journal.entries": JournalEntry[];

  // About
  "about.eyebrow": string;
  "about.heading": string;
  "about.intro": string;
  "about.sections": ProseSection[];

  // Guestbook
  "guestbook.entries": GuestbookEntry[];
};

export type ContentKey = keyof ContentShape;
