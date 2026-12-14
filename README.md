# Günlük Adım — Alışkanlık Takipçisi

Günlük Adım, kullanıcının günlük alışkanlıklarını (kitap okumak, su içmek, yürüyüş yapmak gibi) ekleyip son 7 gün için işaretleyebildiği ve üst üste yapılan gün sayısını (seri) görebildiği sade bir web uygulamasıdır. Veriler tarayıcının **LocalStorage** alanında saklanır; sunucu veya hesap gerekmez.

Bu proje, *Web Geliştirme; Yapay Zeka Proje Yönergesi* kapsamında hazırlanmıştır.

![Uygulama ekran görüntüsü](docs/ekran-goruntusu.png)

- **Canlı bağlantı:** `https://app.netlify.com/projects/gunluk-adim/overview`
- **GitHub deposu:** `https://github.com/Berjinverse/gunluk-adim`

## Özellikler

- Yeni alışkanlık ekleme (boş ve tekrar eden isimler için uyarı)
- Son 7 gün için gün gün işaretleme (kutuya tıklayarak yapıldı / yapılmadı)
- Üst üste yapılan gün sayısını (seri) otomatik hesaplama
- Üstte "Bugün X / Y tamamlandı" özeti ve ilerleme çubuğu
- Alışkanlık silme (onay sorulur)
- Sayfa yenilense de verilerin korunması (LocalStorage)
- Mobil uyumlu tasarım, klavye ile kullanılabilirlik

## Kullanılan Teknolojiler

| Alan | Teknoloji |
| --- | --- |
| Arayüz kütüphanesi | React 18 |
| Geliştirme aracı | Vite 5 |
| Stil | Saf CSS (`src/App.css`) |
| Veri saklama | LocalStorage |
| Yapay zeka asistanı | Claude (Anthropic) |
| Yayın | Netlify / Vercel / GitHub Pages |

## Kurulum

Bilgisayarında [Node.js](https://nodejs.org) (18 veya üzeri) kurulu olmalıdır.

```bash
# 1. Depoyu indir
git clone https://github.com/Berjinverse/gunluk-adim
cd gunluk-adim

# 2. Paketleri kur
npm install

# 3. Geliştirme sunucusunu başlat
npm run dev
```

Terminalde görünen adresi (genellikle `http://localhost:5173`) tarayıcıda aç.

Yayına hazır sürümü üretmek için:

```bash
npm run build     # dist/ klasörünü oluşturur
npm run preview   # üretilen sürümü yerelde dener
```

## Yayına Alma

- **Netlify / Vercel:** Depoyu bağla. Build komutu `npm run build`, yayın klasörü `dist` olmalıdır.
- **GitHub Pages:** `npm run build` sonrası `dist` klasörünün içeriğini yayınla. `vite.config.js` içinde `base: './'` ayarlı olduğu için ek yapılandırma gerekmez.

## Proje Yapısı

```
gunluk-adim/
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg
├── docs/ekran-goruntusu.png
└── src/
    ├── main.jsx                 # Uygulamanın giriş noktası
    ├── App.jsx                  # Ana bileşen: durum, ekleme, silme, kaydetme
    ├── App.css                  # Tüm stiller
    ├── utils.js                 # Tarih, seri hesabı ve LocalStorage fonksiyonları
    └── components/
        └── HabitCard.jsx        # Tek bir alışkanlık kartı
```

## Veri Modeli

```js
{
  id: 1734170000000,                    // benzersiz kimlik
  name: "20 dakika kitap oku",          // alışkanlık adı
  doneDates: ["2026-12-13", "2026-12-14"] // yapıldığı günler (YYYY-AA-GG)
}
```

## Yapay Zekanın Kullanımı

Geliştirme sürecinde yapay zeka asistanı olarak **Claude** kullanılmıştır. Üretilen kod okunmuş, anlaşılmış ve gözden geçirilmiştir.

| Aşama | Yapay zekadan alınan yardım |
| --- | --- |
| Planlama | Proje fikrinin belirlenmesi, ekranların ve veri modelinin (`id`, `name`, `doneDates`) tasarlanması |
| Kurulum | React + Vite proje yapısının ve `package.json` dosyasının hazırlanması |
| Bileşen üretimi | `App` ve `HabitCard` bileşenlerinin, seri hesabı ve LocalStorage fonksiyonlarının yazılması |
| Stil | Saf CSS ile renk paleti, kart yapısı ve mobil uyumlu düzenin önerilmesi |
| Hata ayıklama | Tarih biçimi ve LocalStorage hatalarına karşı `try/catch` önlemlerinin eklenmesi |
| Dokümantasyon | README taslağının hazırlanması |

## Geliştirici

`Berjin Bigçe`
