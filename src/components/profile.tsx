import Image from "next/image";

interface ProfileProps {
  src: string;
  alt: string;
}

export default function Profile({ src, alt }: ProfileProps) {
  return (
    <div className="w-full max-w-md">
      <Image
        src={src}
        alt={alt}
        width={800}
        height={1000}
        className="h-auto w-full object-cover"
        priority
        // The image may be served by QuickDash rather than /public once the
        // operator uploads their own, and remote sources are not statically
        // analysable — so sizing stays explicit and optimisation is skipped for
        // anything that is not a local path.
        unoptimized={src.startsWith("http")}
      />
    </div>
  );
}
