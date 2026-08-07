import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Timeline",
  description: "How the work got here.",
};

export default function TimelinePage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Timeline</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          A history of
          <br />
          building things.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A collection of moments, projects, and experiences that shaped the way
          I build and think.
        </p>
      </header>

      <div className="mt-24">
        <div className="relative border-l border-neutral-200 pl-10 space-y-20">
          <article>
            <p className="text-sm text-neutral-500">2026</p>

            <h2 className="mt-3 text-3xl tracking-tight">Building QuickDash</h2>

            <p className="mt-5 leading-relaxed text-neutral-600">
              Designing and developing a modular business operating system
              focused on helping teams manage their workflows, customers, and
              operations.
            </p>
          </article>

          <article>
            <p className="text-sm text-neutral-500">2026</p>

            <h2 className="mt-3 text-3xl tracking-tight">
              Exploring distributed systems
            </h2>

            <p className="mt-5 leading-relaxed text-neutral-600">
              Diving deeper into infrastructure, decentralized computing,
              networking, and how large systems communicate.
            </p>
          </article>

          <article>
            <p className="text-sm text-neutral-500">2025</p>

            <h2 className="mt-3 text-3xl tracking-tight">
              Expanding software development
            </h2>

            <p className="mt-5 leading-relaxed text-neutral-600">
              Moving beyond individual applications and learning how products,
              platforms, and ecosystems are designed.
            </p>
          </article>

          <article>
            <p className="text-sm text-neutral-500">Earlier</p>

            <h2 className="mt-3 text-3xl tracking-tight">
              Beginning the journey
            </h2>

            <p className="mt-5 leading-relaxed text-neutral-600">
              Learning programming, experimenting with ideas, and discovering a
              passion for building software.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
