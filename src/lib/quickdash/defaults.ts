import type { ContentShape } from "./types";

/**
 * The site's content as it stands today.
 *
 * Two jobs, and it is worth being clear about both:
 *
 * 1. **Seed.** `pnpm quickdash:seed` pushes these values into the workspace once,
 *    so the operator starts from a real page rather than empty boxes.
 * 2. **Fallback.** Every read falls back here, so the site renders correctly
 *    before it is connected, on a preview URL, and if QuickDash is unreachable.
 *
 * Once the layout is settled and the workspace owns the words, job 2 goes away
 * and this file shrinks to placeholder text — but not yet. Deleting it early
 * means a blank site the first time anything goes wrong.
 */
export const defaults: ContentShape = {
  "site.footer.bio":
    "Developer and systems designer building software, exploring ideas, and creating things that sit between technology and people.",
  // Seeded with the one link that is known. Add LinkedIn, X and an email
  // address from the QuickDash dashboard rather than here — that is the whole
  // point of the exercise, and a guessed profile URL is worse than none.
  "site.social": [{ label: "GitHub", url: "https://github.com/asherwilson" }],

  "home.hero.name": "Asher Micah\nWilson",
  "home.hero.tagline": "Software Developer\n& Systems Designer",
  "home.profile.image": "/images/asher.jpg",

  "projects.eyebrow": "Projects",
  "projects.heading": "Things I've built.",
  "projects.intro":
    "Software projects, systems, and experiments exploring technology, design, and new ideas.",
  "projects.items": [
    {
      number: "01",
      title: "QuickDash",
      description: "The modular business operating system for modern teams.",
      stack: ["Next.js", "TypeScript", "Supabase", "Prisma"],
    },
    {
      number: "02",
      title: "NeoEngine",
      description:
        "Distributed compute infrastructure powered by decentralized systems.",
      stack: ["Solana", "Rust", "DePIN"],
    },
    {
      number: "03",
      title: "Maschina",
      description:
        "An AI agent framework built for autonomous software systems.",
      stack: ["AI", "Agents", "Infrastructure"],
    },
  ],

  "journal.eyebrow": "Journal",
  "journal.heading": "Notes from\nthe process.",
  "journal.intro":
    "Small updates, experiments, lessons learned, and things happening behind the scenes.",
  "journal.entries": [
    {
      date: "August 2026",
      title: "Rebuilding my personal website",
      body: "Designing a new personal site focused around projects, writing, experiments, and documenting the process of building software.",
    },
    {
      date: "August 2026",
      title: "Building QuickDash",
      body: "Working through architecture decisions, product design, and the challenge of building a modular business platform.",
    },
    {
      date: "July 2026",
      title: "Exploring distributed systems",
      body: "Spending more time understanding infrastructure, decentralized computing, and how large systems communicate.",
    },
  ],

  "about.eyebrow": "About",
  "about.heading": "Building things\nthat matter.",
  "about.intro":
    "I'm Asher Wilson, a software developer and systems designer interested in building products, exploring technology, and creating things that sit between people and machines.",
  "about.sections": [
    {
      heading: "Who I am",
      paragraphs: [
        "I enjoy understanding how things work, breaking down complex problems, and turning ideas into systems that people can actually use.",
        "My work sits somewhere between software engineering, product thinking, and design.",
      ],
    },
    {
      heading: "What I do",
      paragraphs: [
        "I build software products, design architectures, and experiment with new technologies.",
        "My current focus is building scalable systems, exploring AI, infrastructure, and creating tools that make complex things simpler.",
      ],
    },
    {
      heading: "How I think",
      paragraphs: [
        "I believe good technology comes from understanding the problem deeply before trying to solve it.",
        "The best systems are not just powerful. They are understandable, adaptable, and built with people in mind.",
      ],
    },
    {
      heading: "Beyond software",
      paragraphs: [
        "Outside of building software, I spend time exploring music, learning new ideas, reading, and documenting the process of creating things.",
      ],
    },
  ],

  // Deliberately empty. The two entries that used to be here were invented
  // ("Visitor", "Friend"), and a made-up message on a page whose job is proving
  // trust to a prospective client is worse than an empty one.
  "guestbook.entries": [],
};
