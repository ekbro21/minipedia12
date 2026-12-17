"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "მთავარი" },
  { href: "/search", label: "ძიება" },
  { href: "/articles", label: "ჩემი სტატიები" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header>
      <Link href="/" className="logo">Minipedia</Link>
      <nav>
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
