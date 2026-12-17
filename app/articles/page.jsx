"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function MyArticles() {
  const [articles, setArticles] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // წაკითხვა localStorage-დან
  useEffect(() => {
    setArticles(JSON.parse(localStorage.getItem("articles") || "[]"));
    setLoaded(true);
  }, []);

  // შენახვა ყოველი ცვლილებისას
  useEffect(() => {
    if (loaded) localStorage.setItem("articles", JSON.stringify(articles));
  }, [articles, loaded]);

  function reset() { setEditId(null); setTitle(""); setBody(""); }

  function handleSubmit(e) {
    e.preventDefault();
    if (editId) setArticles(articles.map((a) => (a.id === editId ? { ...a, title, body } : a)));
    else setArticles([{ id: "l" + Date.now(), title, body }, ...articles]);
    reset();
  }

  function handleEdit(a) { setEditId(a.id); setTitle(a.title); setBody(a.body); }

  return (
    <>
      <h1>ჩემი სტატიები</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="t">სათაური</label>
        <input id="t" value={title} onChange={(e) => setTitle(e.target.value)} required minLength={2} />
        <label htmlFor="b">ტექსტი</label>
        <textarea id="b" rows={5} value={body} onChange={(e) => setBody(e.target.value)} required />
        <button type="submit">{editId ? "შენახვა" : "დამატება"}</button>{" "}
        {editId && <button type="button" onClick={reset}>გაუქმება</button>}
      </form>

      {!loaded ? (
        <p className="muted">იტვირთება...</p>
      ) : articles.length === 0 ? (
        <p className="muted">სტატიები ჯერ არ გაქვს. დაამატე პირველი.</p>
      ) : (
        <ul>
          {articles.map((a) => (
            <li key={a.id}>
              <Link href={`/wiki/${a.id}`}>{a.title}</Link>{" "}
              <button onClick={() => handleEdit(a)}>შეცვლა</button>{" "}
              <button onClick={() => setArticles(articles.filter((x) => x.id !== a.id))}>წაშლა</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
