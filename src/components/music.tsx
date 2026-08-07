import AlbumCard from "./album-card";

export default function Music() {
  return (
    <section id="music" className="scroll-mt-24 py-20 sm:py-24">
      <div>
        <p className="mb-10 text-sm uppercase tracking-[0.2em]">Music</p>

        <div className="max-w-3xl">
          <h2 className="text-5xl leading-[1.05] tracking-tight sm:text-6xl">
            A collection of albums,
            <br />
            artists, and sounds that shaped me.
          </h2>
        </div>

        <div className="mt-16 flex snap-x snap-mandatory gap-8 overflow-x-auto pb-6">
          <AlbumCard
            title="Random Access Memories"
            artist="Daft Punk"
            year="2013"
          />

          <AlbumCard title="Discovery" artist="Daft Punk" year="2001" />

          <AlbumCard title="Blonde" artist="Frank Ocean" year="2016" />

          <AlbumCard title="IGOR" artist="Tyler, The Creator" year="2019" />

          <AlbumCard title="Currents" artist="Tame Impala" year="2015" />

          <AlbumCard
            title="The Dark Side of the Moon"
            artist="Pink Floyd"
            year="1973"
          />

          <AlbumCard title="Cross" artist="Justice" year="2007" />

          <AlbumCard title="After Hours" artist="The Weeknd" year="2020" />
        </div>
      </div>
    </section>
  );
}
