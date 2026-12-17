# ETHOS – Kurumsal Web Sitesi Demosu

ETHOS Yangın Danışmanlık için hazırlanmış **bağımsız demo** çalışması (resmi site değildir).
Next.js 16 + Tailwind CSS 4, tamamen statik. Arama motorlarına kapalıdır (noindex + robots.txt).

## Bilgisayarda çalıştırma
    npm install
    npm run dev        # http://localhost:3000

## Vercel'e yükleme (ücretsiz)
1. Bu klasörü GitHub'da yeni bir repoya yükle (ör. hamzzapeker/ethos-demo).
2. vercel.com → Add New → Project → repoyu seç → Deploy (ayar değiştirmeye gerek yok).
3. Proje adını `ethos-demo` yaparsan adres `ethos-demo.vercel.app` olur (boşsa).

## Düzenleme
- Şirket bilgileri, hizmet ve uzmanlık metinleri: `lib/site.js`
- Sayfalar: `app/*/page.jsx` · Bileşenler: `components/`
- İletişim formu demo modundadır: veri göndermez, saklamaz.
