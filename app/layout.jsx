import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Minipedia", description: "მინი ენციკლოპედია" };

export default function RootLayout({ children }) {
  return (
    <html lang="ka">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
