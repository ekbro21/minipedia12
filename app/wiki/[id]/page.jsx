import Link from "next/link";
import { notFound } from "next/navigation";
import { getSummary } from "@/lib/wiki";
import LocalArticle from "./LocalArticle";

// დინამიური მარშუტი: /wiki/თბილისი (ვიკიპედია) ან /wiki/l123 (ჩემი სტატია)
export default async function ArticlePage({ params }) {
  const id = decodeURIComponent(params.id);
  let content;

  if (/^l\d+$/.test(id)) {
    content = <LocalArticle id={id} />;
  } else {
    const a = await getSummary(id);
    if (!a) notFound();
    content = (
      <>
        <h1>{a.title}</h1>
        {a.thumbnail && <img src={a.thumbnail.source} alt={a.title} width={300} />}
        <p>{a.extract}</p>
        {a.content_urls && (
          <p><a href={a.content_urls.desktop.page} target="_blank" rel="noreferrer">სრული სტატია ვიკიპედიაზე</a></p>
        )}
      </>
    );
  }

  return (
    <article>
      <Link href="/search">&larr; ძიება</Link>
      {content}
    </article>
  );
}
