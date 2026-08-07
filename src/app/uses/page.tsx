import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Uses",
  description: "The hardware, software and tools behind the work.",
};

export default function UsesPage() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Uses</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Coming soon.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A rundown of the hardware, software and tools I actually reach for.
          Still being written.
        </p>
      </header>
    </section>
  );
}
