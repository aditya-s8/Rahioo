"use client";

import { ThemeToggle } from "@/components/ui";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Explore" },
  { href: "/results", label: "Trips" },
  { href: "/saved", label: "Saved" },
  { href: "/login", label: "Login" }
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 shadow-sm backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-heading text-lg font-bold text-primary">
          Raahioo
        </Link>
        <nav className="flex items-center gap-4 text-sm md:gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "font-semibold text-accent"
                  : "text-text/80 transition hover:text-primary dark:text-slate-100/80"
              }
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
