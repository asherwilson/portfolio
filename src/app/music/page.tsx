import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Music",
  description: "What is on rotation.",
};

export default function MusicPage() {
  return (
    <section className="mx-auto max-w-4xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Music</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          The sounds
          <br />
          behind the work.
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-neutral-600">
          Music, artists, and albums that influence my creativity and the way I
          think.
        </p>
      </header>

      <div className="mt-24 space-y-24">
        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Currently Listening
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <article className="border border-neutral-200 p-8">
              <div className="aspect-square border border-neutral-200">
                <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                  Album Cover
                </div>
              </div>

              <h3 className="mt-6 text-2xl tracking-tight">Album Name</h3>

              <p className="mt-2 text-neutral-500">Artist Name</p>
            </article>

            <article className="border border-neutral-200 p-8">
              <div className="aspect-square border border-neutral-200">
                <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                  Album Cover
                </div>
              </div>

              <h3 className="mt-6 text-2xl tracking-tight">Album Name</h3>

              <p className="mt-2 text-neutral-500">Artist Name</p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Favorites
          </h2>

          <div className="mt-10 space-y-8">
            <article>
              <h3 className="text-2xl tracking-tight">Artist Name</h3>

              <p className="mt-2 text-neutral-600">Album Name</p>
            </article>

            <article>
              <h3 className="text-2xl tracking-tight">Artist Name</h3>

              <p className="mt-2 text-neutral-600">Album Name</p>
            </article>

            <article>
              <h3 className="text-2xl tracking-tight">Artist Name</h3>

              <p className="mt-2 text-neutral-600">Album Name</p>
            </article>
          </div>
        </section>

        <section>
          <h2 className="text-sm uppercase tracking-widest text-neutral-500">
            Playlists
          </h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Collections of music for building, thinking, designing, and
            creating.
          </p>
        </section>
      </div>
    </section>
  );
}
