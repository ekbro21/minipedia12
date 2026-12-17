import Link from "next/link";
import { featured, getSummary } from "@/lib/wiki";

export default async function Home() {
  const items = await Promise.all(
    featured.map(async (title) => {
      try {
        const summary = await getSummary(title);
        return { title, extract: summary?.extract || null };
      } catch {
        return { title, extract: null };
      }
    })
  );

  const currentDate = new Date().toLocaleDateString("ka-GE", {
    day: "numeric", month: "long", year: "numeric"
  });

  return (
    <div className="home-page">
      <section className="welcome">
        <h1>მოგესალმები Minipedia-ში</h1>
        <p>თავისუფალი ენციკლოპედია, სადაც შეგიძლია აღმოაჩინო და შექმნა ცოდნა.</p>
        <p className="muted">{currentDate} · სტატიები ქართულად</p>
        <p><Link href="/search">სტატიების ძიება</Link> · <Link href="/articles">შენი სტატიების მართვა</Link></p>
      </section>

      <div className="home-columns">
        <section className="info-panel green">
          <h2>რჩეული სტატიები</h2>
          <ul>
            {items.slice(0, Math.ceil(items.length / 2)).map((item) => (
              <li key={item.title}>
                <Link href={`/wiki/${encodeURIComponent(item.title)}`}>{item.title}</Link>
                <div className="muted">
                  {item.extract
                    ? item.extract.slice(0, 240) + (item.extract.length > 240 ? "…" : "")
                    : "სტატიის აღწერა ამჟამად მიუწვდომელია."}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="info-panel blue">
          <h2>აღმოაჩინე მეტი</h2>
          <ul>
            {items.slice(Math.ceil(items.length / 2)).map((item) => (
              <li key={item.title}>
                <Link href={`/wiki/${encodeURIComponent(item.title)}`}>{item.title}</Link>
                <div className="muted">
                  {item.extract
                    ? item.extract.slice(0, 240) + (item.extract.length > 240 ? "…" : "")
                    : "სტატიის აღწერა ამჟამად მიუწვდომელია."}
                </div>
              </li>
            ))}
          </ul>
          <h2>Minipedia-ს შესახებ</h2>
          <p>მოძებნე ენციკლოპედიური ინფორმაცია ან დაამატე საკუთარი სტატია „ჩემი სტატიების“ გვერდიდან.</p>
          <p><Link href="/search">გადასვლა ძიებაზე →</Link></p>
        </section>
      </div>
    </div>
  );
}
