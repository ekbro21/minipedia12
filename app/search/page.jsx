"use client";
import { useState } from "react";
import Link from "next/link";
import { searchWiki } from "@/lib/wiki";

// კლიენტის კომპონენტი (CSR): ძიება ბრაუზერში
export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | error | done

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setResults(null);
    try {
      setResults(await searchWiki(query));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <h1>ძიება</h1>
      <form onSubmit={handleSubmit}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="მაგ. ბათუმი" required aria-label="საძიებო სიტყვა" />
        <button type="submit">ძებნა</button>
      </form>

      {status === "loading" && <p className="muted">იძებნება...</p>}
      {status === "error" && <p>ძიება ვერ შესრულდა. შეამოწმე კავშირი და სცადე თავიდან.</p>}
      {status === "done" && results.length === 0 && <p>ვერაფერი მოიძებნა.</p>}
      {status === "done" && results.length > 0 && (
        <ul>
          {results.map((r) => (
            <li key={r.title}>
              <Link href={`/wiki/${encodeURIComponent(r.title)}`}>{r.title}</Link>
              {r.desc && <div className="muted">{r.desc}</div>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
