import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
}

export default function Button({ href, children, icon }: ButtonProps) {
  return (
    <Link
      href={href}
      className="inline-flex h-11 min-w-56 items-center justify-center gap-3 bg-black px-10 text-sm text-white tracking-wide transition-opacity hover:opacity-80"
    >
      {children}
      {icon}
    </Link>
  );
}
