import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and longer pieces on software and design.",
};

export default function WritingPage() {
  return (
    <section className="mx-auto max-w-4xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Writing</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Thoughts,
          <br />
          experiments,
          <br />
          and things I&apos;m learning.
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-neutral-600">
          Notes on building software, exploring ideas, and documenting the
          process along the way.
        </p>
      </header>

      <div className="mt-32 space-y-16">
        <article>
          <p className="text-sm text-neutral-500">Featured</p>

          <h2 className="mt-6 text-4xl tracking-tight">
            Building the Future of Software
          </h2>

          <p className="mt-5 max-w-2xl leading-relaxed text-neutral-600">
            Notes on creating systems, products, and software that scale beyond
            simple features.
          </p>

          <p className="mt-6 text-sm text-neutral-500">Systems · 8 min read</p>
        </article>

        <div className="border-t border-neutral-200 pt-12">
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            All Writing
          </h2>

          <div className="mt-10 space-y-10">
            <article>
              <p className="text-sm text-neutral-500">01</p>

              <h3 className="mt-3 text-2xl tracking-tight">
                Designing Products That Feel Good
              </h3>

              <p className="mt-3 text-neutral-600">Design · 6 min read</p>
            </article>

            <article>
              <p className="text-sm text-neutral-500">02</p>

              <h3 className="mt-3 text-2xl tracking-tight">
                Lessons From Building QuickDash
              </h3>

              <p className="mt-3 text-neutral-600">Engineering · 10 min read</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
