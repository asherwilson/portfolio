import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now",
  description: "What I am focused on at the moment.",
};

export default function NowPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Now</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          What I&apos;m doing
          <br />
          right now.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A snapshot of what I&apos;m building, learning, and thinking about at
          the moment.
        </p>
      </header>

      <div className="mt-24 space-y-20">
        <section>
          <h2 className="text-3xl tracking-tight">Building</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Currently building software products and exploring ideas around
            systems design, infrastructure, and the future of software.
          </p>

          <p className="mt-4 leading-relaxed text-neutral-600">
            Main focus: QuickDash — a modular business operating system designed
            for modern teams.
          </p>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Learning</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Exploring distributed systems, Rust, decentralized infrastructure,
            artificial intelligence, and better ways to design software.
          </p>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Exploring</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Thinking about how technology can become more human, accessible, and
            useful beyond traditional applications.
          </p>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Reading</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Books, essays, technical papers, and anything that helps me better
            understand software, creativity, and systems.
          </p>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Listening</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Music, conversations, and ideas that influence how I think and
            create.
          </p>
        </section>
      </div>

      <footer className="mt-24 border-t border-neutral-200 pt-8">
        <p className="text-sm text-neutral-500">Last updated August 2026</p>
      </footer>
    </section>
  );
}
