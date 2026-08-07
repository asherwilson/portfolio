"use client";

import { ArrowUpRight } from "@phosphor-icons/react";

import Button from "./button";

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex min-h-[50vh] items-center justify-center py-32"
    >
      <div className="max-w-3xl text-center">
        <p className="mb-8 text-sm uppercase tracking-[0.2em]">Contact</p>

        <h2 className="text-5xl leading-tight tracking-tight sm:text-6xl">
          Let's build something
          <br />
          meaningful.
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed">
          Software, systems, design, and interesting ideas. I'm always open to
          conversations and collaborations.
        </p>

        <div className="mt-10 flex justify-center">
          <Button
            href="/contact"
            icon={<ArrowUpRight size={18} weight="regular" />}
          >
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}
