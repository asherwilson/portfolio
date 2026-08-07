import type { Metadata } from "next";
import Link from "next/link";

import { getContent } from "@/lib/quickdash/content";

export const metadata: Metadata = {
  title: "Links",
  description: "Places to find me and things worth a click.",
};

export default async function LinksPage() {
  const content = await getContent();

  // Both lists come from the same slots the rest of the site reads, so this
  // page can no longer drift from /projects or the footer the way it had.
  const projects = content
    .get("projects.items")
    .filter((project) => project.url);
  const social = content.get("site.social").filter((link) => link.url);

  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Links</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Find me
          <br />
          elsewhere.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A collection of places, projects, and resources connected to me.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        {projects.length > 0 && (
          <section>
            <h2 className="text-sm uppercase tracking-widest text-neutral-500">
              Projects
            </h2>

            <div className="mt-8 flex flex-col gap-5">
              {projects.map((project) => (
                <a
                  key={project.title}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between text-xl"
                >
                  <span>{project.title}</span>

                  <span>→</span>
                </a>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Writing
          </h2>

          <div className="mt-8 flex flex-col gap-5">
            <Link
              href="/writing"
              className="flex items-center justify-between text-xl"
            >
              <span>Writing</span>

              <span>→</span>
            </Link>

            <Link
              href="/journal"
              className="flex items-center justify-between text-xl"
            >
              <span>Journal</span>

              <span>→</span>
            </Link>

            <Link
              href="/notes"
              className="flex items-center justify-between text-xl"
            >
              <span>Notes</span>

              <span>→</span>
            </Link>
          </div>
        </section>

        {social.length > 0 && (
          <section>
            <h2 className="text-sm uppercase tracking-widest text-neutral-500">
              Social
            </h2>

            <div className="mt-8 flex flex-col gap-5">
              {social.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="me noreferrer"
                  className="flex items-center justify-between text-xl"
                >
                  <span>{link.label}</span>

                  <span>→</span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
