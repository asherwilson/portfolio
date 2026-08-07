import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shelf",
  description: "Tools, hardware and things worth keeping.",
};

export default function ShelfPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Shelf</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Things I use,
          <br />
          keep, and like.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A collection of tools, objects, and ideas that are part of my daily
          life.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Development
          </h2>

          <div className="mt-10 space-y-8">
            <article>
              <h3 className="text-2xl tracking-tight">Visual Studio Code</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                My primary environment for building software.
              </p>
            </article>

            <article>
              <h3 className="text-2xl tracking-tight">Terminal</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                Where most of my development workflow happens.
              </p>
            </article>

            <article>
              <h3 className="text-2xl tracking-tight">Next.js</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                The framework I use most often for building applications.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Hardware
          </h2>

          <div className="mt-10 space-y-8">
            <article>
              <h3 className="text-2xl tracking-tight">Computer Setup</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                The tools I use every day to design, develop, and create.
              </p>
            </article>

            <article>
              <h3 className="text-2xl tracking-tight">Audio</h3>

              <p className="mt-3 leading-relaxed text-neutral-600">
                Music and sound are a big part of my creative process.
              </p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Books
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            References, ideas, and books that have influenced how I think about
            software, design, and creativity.
          </p>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Software
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Applications and services that are part of my everyday workflow.
          </p>
        </section>
      </div>
    </section>
  );
}
