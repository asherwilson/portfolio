import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photos",
  description: "Collected images.",
};

export default function PhotosPage() {
  return (
    <section className="mx-auto max-w-5xl py-20">
      <header className="max-w-3xl">
        <p className="text-sm text-neutral-500">Photos</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Moments,
          <br />
          places,
          <br />
          and memories.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          A collection of images, places, and moments worth remembering.
        </p>
      </header>

      <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="aspect-square border border-neutral-200">
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            Photo
          </div>
        </div>

        <div className="aspect-square border border-neutral-200">
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            Photo
          </div>
        </div>

        <div className="aspect-square border border-neutral-200">
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            Photo
          </div>
        </div>

        <div className="aspect-square border border-neutral-200">
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            Photo
          </div>
        </div>

        <div className="aspect-square border border-neutral-200">
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            Photo
          </div>
        </div>

        <div className="aspect-square border border-neutral-200">
          <div className="flex h-full items-center justify-center text-sm text-neutral-400">
            Photo
          </div>
        </div>
      </div>

      <div className="mt-24 border-t border-neutral-200 pt-12">
        <h2 className="text-sm uppercase tracking-widest text-neutral-500">
          Collections
        </h2>

        <div className="mt-8 space-y-8">
          <div>
            <h3 className="text-2xl tracking-tight">Places</h3>

            <p className="mt-3 text-neutral-600">
              Cities, landscapes, and places visited.
            </p>
          </div>

          <div>
            <h3 className="text-2xl tracking-tight">Projects</h3>

            <p className="mt-3 text-neutral-600">
              Behind-the-scenes moments from things I've built.
            </p>
          </div>

          <div>
            <h3 className="text-2xl tracking-tight">Life</h3>

            <p className="mt-3 text-neutral-600">
              Personal moments and memories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
