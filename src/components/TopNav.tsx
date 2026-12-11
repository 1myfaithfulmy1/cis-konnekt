"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/config/brand";
import { ru } from "@/content/ru";

const LEFT_LINKS = [
  { href: "/", label: ru.nav.feed },
  { href: "/profile", label: ru.nav.profile },
] as const;

const RIGHT_LINKS = [
  { href: "/messages", label: ru.nav.messages },
  { href: "/cabinet", label: ru.nav.cabinet },
] as const;

/** Верхнее меню — показывается только на широких экранах (на телефоне навигация внизу). */
export function TopNav() {
  const pathname = usePathname();

  function isLinkActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  function NavLink({ href, label }: { href: string; label: string }) {
    const isActive = isLinkActive(href);
    return (
      <Link
        href={href}
        className={`text-sm font-medium transition-colors duration-150 ${
          isActive ? "text-glow-accent text-accent" : "text-muted hover:text-foreground"
        }`}
      >
        {label}
      </Link>
    );
  }

  return (
    <header className="sticky top-0 z-20 hidden border-b border-border bg-surface/70 backdrop-blur-md md:block">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-4">
        <nav className="flex items-center gap-6">
          {LEFT_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>

        <Link href="/" className="font-display text-2xl text-foreground transition-opacity duration-150 hover:opacity-80">
          {brand.name}
        </Link>

        <nav className="flex items-center justify-end gap-6">
          {RIGHT_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>
      </div>
    </header>
  );
}
