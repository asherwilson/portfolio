import Link from "next/link";

import { getContent } from "@/lib/quickdash/content";

export default async function Footer() {
  const content = await getContent();
  const social = content.get("site.social").filter((link) => link.url);

  return (
    <footer className="mt-32 pb-16">
      <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
        <div>
          <Link
            href="/"
            className="text-xl tracking-tight transition-opacity duration-300 hover:opacity-50"
          >
            Ash.
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-neutral-600">
            {content.get("site.footer.bio")}
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <p className="mb-4 text-sm text-neutral-500">Work</p>

            <div className="flex flex-col gap-3 text-sm">
              <Link href="/projects">Projects</Link>

              <Link href="/lab">Lab</Link>

              <Link href="/experiments">Experiments</Link>

              <Link href="/services">Services</Link>

              <Link href="/resume">Resume</Link>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm text-neutral-500">Writing</p>

            <div className="flex flex-col gap-3 text-sm">
              <Link href="/writing">Writing</Link>

              <Link href="/journal">Journal</Link>

              <Link href="/notes">Notes</Link>

              <Link href="/reading">Reading</Link>

              <Link href="/changelog">Changelog</Link>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm text-neutral-500">Personal</p>

            <div className="flex flex-col gap-3 text-sm">
              <Link href="/about">About</Link>

              <Link href="/now">Now</Link>

              <Link href="/timeline">Timeline</Link>

              <Link href="/music">Music</Link>

              <Link href="/photos">Photos</Link>

              <Link href="/shelf">Shelf</Link>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm text-neutral-500">More</p>

            <div className="flex flex-col gap-3 text-sm">
              <Link href="/design">Design</Link>

              <Link href="/colophon">Colophon</Link>

              <Link href="/guestbook">Guestbook</Link>

              <Link href="/links">Links</Link>

              <Link href="/archive">Archive</Link>

              <Link href="/uses">Uses</Link>

              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm text-neutral-500">Social</p>

            <div className="flex flex-col gap-3 text-sm">
              {social.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="me noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} Asher Wilson. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
