import { getContent } from "@/lib/quickdash/content";

import Profile from "./profile";

export default async function Hero() {
  const content = await getContent();

  return (
    <section className="pt-0 pb-12 sm:pt-0 sm:pb-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex h-full flex-col justify-end">
          <h1 className="whitespace-pre-line text-7xl leading-[0.85] tracking-tight sm:text-8xl lg:text-9xl">
            {content.get("home.hero.name")}
          </h1>

          <p className="mt-8 whitespace-pre-line text-xl tracking-tight">
            {content.get("home.hero.tagline")}
          </p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Profile
            src={content.get("home.profile.image")}
            alt={content.get("home.hero.name").replace(/\n/g, " ")}
          />
        </div>
      </div>
    </section>
  );
}
