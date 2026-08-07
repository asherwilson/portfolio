import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import { getContent } from "@/lib/quickdash/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project, or just a conversation.",
};

export default async function ContactPage() {
  const content = await getContent();
  const social = content.get("site.social").filter((link) => link.url);

  return (
    <section className="mx-auto max-w-3xl py-20">
      <header>
        <p className="text-sm text-neutral-500">Contact</p>

        <h1 className="mt-6 text-6xl leading-[0.95] tracking-tight">
          Let&apos;s build
          <br />
          something.
        </h1>

        <p className="mt-8 text-xl leading-relaxed text-neutral-600">
          Whether it&apos;s a project, collaboration, or just a conversation,
          I&apos;d love to hear from you.
        </p>
      </header>

      <div className="mt-24 space-y-16">
        <section>
          <h2 className="text-3xl tracking-tight">Get in touch</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Tell me what you&apos;re working on. Everything sent here lands
            directly in my inbox, and I usually respond when I&apos;m not
            building something.
          </p>

          <ContactForm />
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Elsewhere</h2>

          <div className="mt-6 flex flex-col gap-4 text-neutral-600">
            {social.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="me noreferrer"
              >
                {link.label} →
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl tracking-tight">Working together</h2>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Interested in software development, product design, systems
            architecture, or exploring a new idea?
          </p>

          <p className="mt-4 leading-relaxed text-neutral-600">
            Feel free to reach out and tell me what you&apos;re working on.
          </p>
        </section>
      </div>
    </section>
  );
}
