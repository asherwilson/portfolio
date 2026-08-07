import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed on this site, and when.",
};

export default function ChangelogPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Changelog</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Updates,
          <br />
          improvements,
          <br />
          changes.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A record of changes, releases, and improvements made over time.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <article>
          <div className="flex items-baseline justify-between">
            <h2 className="text-3xl tracking-tight">v1.0</h2>

            <span className="text-sm text-neutral-500">August 2026</span>
          </div>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Launched a new personal website focused around projects, writing,
            experiments, and documenting the process of building software.
          </p>

          <div className="mt-8">
            <h3 className="text-sm uppercase tracking-widest text-neutral-500">
              Added
            </h3>

            <ul className="mt-5 space-y-3 text-neutral-600">
              <li>Personal homepage</li>

              <li>Project archive</li>

              <li>Writing section</li>

              <li>Journal and notes</li>
            </ul>
          </div>
        </article>

        <article>
          <div className="flex items-baseline justify-between">
            <h2 className="text-3xl tracking-tight">v0.5</h2>

            <span className="text-sm text-neutral-500">July 2026</span>
          </div>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Created the foundation for the website architecture, design system,
            and component structure.
          </p>

          <div className="mt-8">
            <h3 className="text-sm uppercase tracking-widest text-neutral-500">
              Changed
            </h3>

            <ul className="mt-5 space-y-3 text-neutral-600">
              <li>Established typography system</li>

              <li>Built reusable components</li>

              <li>Created page architecture</li>
            </ul>
          </div>
        </article>

        <article>
          <div className="flex items-baseline justify-between">
            <h2 className="text-3xl tracking-tight">v0.1</h2>

            <span className="text-sm text-neutral-500">Beginning</span>
          </div>

          <p className="mt-6 leading-relaxed text-neutral-600">
            The beginning of the project.
          </p>
        </article>
      </div>
    </section>
  );
}
