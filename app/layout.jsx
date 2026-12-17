import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: { default: "ETHOS Yangın Danışmanlık ve Projelendirme (Demo)", template: "%s | ETHOS (Demo)" },
  description:
    "Can ve yangın güvenliği alanında bağımsız danışmanlık, projelendirme, teknik raporlama, ihale belgeleri ve uygulama denetimi. Bağımsız demo çalışması.",
  // Demo: arama motorlarında resmi site gibi görünmemesi için indekslenmez.
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#1c1c1c" };

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
