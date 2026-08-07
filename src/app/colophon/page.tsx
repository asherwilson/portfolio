import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Colophon",
  description: "How this site was built.",
};

export default function ColophonPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Colophon</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          About this
          <br />
          website.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          The tools, technologies, and decisions behind this site.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-3xl tracking-tight">Built With</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            This website is built with modern web technologies focused on
            performance, simplicity, and maintainability.
          </p>

          <ul className="mt-6 space-y-3 text-neutral-600">
            <li>Next.js</li>

            <li>TypeScript</li>

            <li>Tailwind CSS</li>

            <li>React</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Design</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            The design focuses on typography, spacing, and clarity rather than
            heavy visual decoration.
          </p>

          <p className="mt-4 leading-relaxed text-neutral-600">
            The goal is to create a space that feels more like a personal
            workspace than a traditional portfolio.
          </p>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Typography</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Typography is intentionally simple, using a small set of fonts and
            strong hierarchy to create structure.
          </p>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Philosophy</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            This website is constantly evolving. It is a place to document what
            I build, what I learn, and the ideas I explore.
          </p>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Last Updated</h2>

          <p className="mt-6 text-neutral-600">August 2026</p>
        </section>
      </div>
    </section>
  );
}
