interface AlbumCardProps {
  title: string;
  artist: string;
  year: string;
}

export default function AlbumCard({ title, artist, year }: AlbumCardProps) {
  return (
    <article className="w-[260px] shrink-0 snap-start sm:w-[280px]">
      <div className="aspect-square w-full bg-neutral-100" />

      <div className="mt-5">
        <h3 className="text-xl tracking-tight">{title}</h3>

        <p className="mt-1 text-sm text-neutral-600">{artist}</p>

        <p className="mt-1 text-sm text-neutral-500">{year}</p>
      </div>
    </article>
  );
}
