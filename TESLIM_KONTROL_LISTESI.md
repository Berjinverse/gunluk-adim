# Teslim Kontrol Listesi

Yönergedeki 7. adıma (Dokümantasyon ve teslim) göre sırayla yap.

## 1. Çalıştır ve dene
```bash
npm install
npm run dev
```
- Alışkanlık ekle, kutuları işaretle, sayfayı yenile, sil: hepsini dene.
- `npm run build` hatasız bitmeli.

## 2. Ekran görüntüsü
- `docs/ekran-goruntusu.png` dosyası hazırdır (örnek veriyle).
- İstersen kendi çalışan uygulamandan yeni bir ekran görüntüsü alıp aynı dosyanın üzerine yaz.

## 3. README
- `README.md` içindeki 3 yeri doldur: **canlı link**, **GitHub linki**, **ad soyad**.

## 4. GitHub'a yükle (public depo)
1. github.com'da `gunluk-adim` adında **Public** bir depo oluştur (README ekleme).
2. Proje klasöründe:
```bash
git init
git add .
git commit -m "İlk sürüm: Günlük Adım alışkanlık takipçisi"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/gunluk-adim.git
git push -u origin main
```

## 5. Canlıya al
**Netlify:** Add new site → Import from Git → depoyu seç → Build command `npm run build`, Publish directory `dist` → Deploy.
**Vercel:** Add New → Project → depoyu seç → ayarlar otomatik algılanır → Deploy.

## 6. Teslim formu
- [ ] GitHub linkini forma yapıştır
- [ ] Canlı linki forma yapıştır
- [ ] Canlı linki README'ye de yaz ve tekrar `git push` yap

## Yönerge uyum tablosu
| Yönerge maddesi | Karşılığı |
| --- | --- |
| Çatı seçimi, LocalStorage | React (Vite) + LocalStorage |
| Yapay zeka aracı | Claude |
| Kurulum, stil | Vite, saf CSS |
| Planlama, geliştirme | Fikir, ekran ve veri modeli README'de |
| En az 1 ekran görüntüsü | `docs/ekran-goruntusu.png` |
| README | `README.md` (açıklama, kurulum, teknolojiler, yapay zeka kullanımı) |
| Public GitHub deposu | Adım 4 |
| Canlı yayın linki | Adım 5 |
