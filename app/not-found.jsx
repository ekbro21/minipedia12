import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>სტატია ვერ მოიძებნა</h1>
      <Link href="/search">სცადე ძიება</Link>
    </>
  );
}
