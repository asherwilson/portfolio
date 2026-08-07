"use client";

import { List, X } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on navigation. Without this the menu stays open over the page you
  // just moved to, which reads as a broken link on a phone.
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the trigger, not a value the effect reads.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes it, matching every other overlay a person has used.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="relative">
      <div className="flex items-center justify-between py-6">
        <Link
          href="/"
          className="text-xl tracking-tight transition-opacity duration-300 hover:opacity-50"
        >
          Ash.
        </Link>

        <nav className="hidden w-[448px] items-center justify-between text-sm md:flex">
          <Link href="/projects" className="group relative">
            Projects
            <span className="absolute -bottom-2 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link href="/writing" className="group relative">
            Writing
            <span className="absolute -bottom-2 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link href="/#music" className="group relative">
            Music
            <span className="absolute -bottom-2 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link href="/resume" className="group relative">
            Resume
            <span className="absolute -bottom-2 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link href="/about" className="group relative">
            About
            <span className="absolute -bottom-2 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link href="/contact" className="group relative">
            Contact
            <span className="absolute -bottom-2 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
          </Link>
        </nav>

        <button
          type="button"
          className="transition-transform duration-300 hover:scale-110 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <List size={24} />}
        </button>

        {open && (
          <nav
            id="mobile-nav"
            className="absolute left-0 top-full z-50 mt-6 flex w-full flex-col gap-5 border border-neutral-200 bg-white p-6 text-sm md:hidden"
          >
            <Link href="/projects">Projects</Link>

            <Link href="/writing">Writing</Link>

            <Link href="/#music">Music</Link>

            <Link href="/resume">Resume</Link>

            <Link href="/about">About</Link>

            <Link href="/contact">Contact</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
