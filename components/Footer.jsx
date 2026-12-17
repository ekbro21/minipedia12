import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <span>&copy; {new Date().getFullYear()} Minipedia</span>
      <nav>
        <Link href="/">მთავარი</Link>
        <Link href="/search">ძიება</Link>
        <Link href="/articles">ჩემი სტატიები</Link>
      </nav>
    </footer>
  );
}
