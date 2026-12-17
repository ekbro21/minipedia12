"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function LocalArticle({ id }) {
  const [article, setArticle] = useState(undefined);

  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem("articles") || "[]");
      setArticle(list.find((item) => item.id === id) || null);
    } catch {
      setArticle(null);
    }
  }, [id]);

  if (article === undefined) return <p className="muted">სტატია იტვირთება...</p>;
  if (article === null) return <><h1>სტატია ვერ მოიძებნა</h1><p>შესაძლოა ის წაშლილია ან სხვა ბრაუზერში იყო შენახული.</p><Link href="/articles">ჩემს სტატიებზე დაბრუნება</Link></>;
  return <><h1>{article.title}</h1><p>{article.body}</p><p className="muted">პირადი ჩანაწერი · შენს ბრაუზერში შენახული</p></>;
}
