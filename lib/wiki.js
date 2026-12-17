export const WIKI = "https://ka.wikipedia.org";

export const featured = ["თბილისი", "საქართველო", "ვეფხისტყაოსანი", "ილია ჭავჭავაძე", "ყაზბეგი", "ხინკალი"];

// სტატიის მოკლე აღწერა (null თუ ვერ მოიძებნა)
export async function getSummary(title) {
  const res = await fetch(`${WIKI}/api/rest_v1/page/summary/${encodeURIComponent(title)}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("ვიკიპედიამ შეცდომა დააბრუნა: " + res.status);
  return res.json();
}

export async function searchWiki(q) {
  const url = `${WIKI}/w/api.php?action=opensearch&search=${encodeURIComponent(q)}&limit=10&format=json&origin=*`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("ძიება ვერ შესრულდა");
  const [, titles, descs] = await res.json();
  return titles.map((t, i) => ({ title: t, desc: descs[i] }));
}
