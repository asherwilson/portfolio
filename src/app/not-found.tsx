import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">404</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Nothing here.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          That page either moved or never existed.
        </p>

        <Link
          href="/"
          className="mt-12 inline-block text-xl underline underline-offset-8"
        >
          Back home →
        </Link>
      </header>
    </section>
  );
}
