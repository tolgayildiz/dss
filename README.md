# Karar Destek Sistemi (DSS)

Bu depo, yüksek lisans ödevi kapsamında geliştirilen "Karar Destek Sistemi (DSS)" uygulamasının kaynak kodlarını içerir. Uygulama Angular ile yazılmıştır ve grup projesi sunumu PDF'i `Presentations/END 503 Grup Projesi Sunum - TolgaYildiz-SercanArici.pdf` altında bulunmaktadır.

Özet:
- Proje: Karar Destek Sistemi (Decision Support System)
- Teknoloji: Angular (uygulama Source/ klasöründe)
- Amaç: Veri tabanlı karar destek arayüzü; raporlama, filtreleme, tema desteği ve dosya (PDF/Excel) dışa aktarımı.

İçindekiler
- `Source/` - Angular uygulamasının kaynak kodu
- `build/` - Derlenmiş ve dağıtıma hazır önceden üretilmiş dosyalar (deployment)
- `Presentations/` - Proje sunumu ve diğer belgeler

Hızlı başlatma (dev)
1. Çalışma dizinine girin ve `Source` klasöründe bağımlılıkları kurun:

```bash
cd Source
npm install
```

2. Geliştirme sunucusunu başlatın:

```bash
npm start
# veya
ng serve
```

3. Tarayıcıda açın: http://localhost:4200/

Build (üretim)
```bash
cd Source
npm run build
# Üretilen dosyalar `Source/dist/` veya kök `build/` klasöründe olabilir; projede `build/` altında örnek derleme dosyaları mevcuttur.
```

Testler
- Birim testleri çalıştırmak için:

```bash
cd Source
npm test
```

Öne çıkan özellikler
- Modern Angular (CLI) tabanlı frontend
- DevExtreme bileşenleri ile zengin kullanıcı arayüzü
- PDF/Excel dışa aktarım (jspdf, exceljs, jspdf-autotable)
- Tema desteği (light/dark) ve SASS değişkenleri

Proje yapısı (kısa)
- `Source/src/app/` - uygulama bileşenleri, modüller, servisler ve sayfalar
- `Source/src/assets/` - statik varlıklar (ikonlar, favicon vb.)
- `Source/src/environments/` - çevre yapılandırmaları

Sunum ve daha fazla bilgi
- Proje sunumu: `Presentations/END 503 Grup Projesi Sunum - TolgaYildiz-SercanArici.pdf`

Yazarlar
- Tolga Yıldız
- Sercan Arıcı

Lisans
- Proje kökünde `LICENSE` dosyası bulunmaktadır. Depoyu public paylaşmadan önce lisans içeriğini kontrol edin.

İyi çalışmalar! Eğer README'de özel bir bölüm eklemek isterseniz (ör. ekran görüntüleri, kullanım senaryoları, demo linkleri), ekleyeyim.

Ekran Görüntüleri
------------------
Projede yer alan ekran görüntülerinin dosya adlarındaki boşluklar kaldırıldı. Aşağıda mevcut ekran görüntüleri listelenmiştir:

![Ekran1](Screenshots/EkranResmi2024-05-1109.24.23.png)
![Ekran2](Screenshots/EkranResmi2024-05-1109.24.34.png)
![Ekran3](Screenshots/EkranResmi2024-05-1109.24.46.png)
![Ekran4](Screenshots/EkranResmi2024-05-1109.24.56.png)
![Ekran5](Screenshots/EkranResmi2024-05-1109.25.14.png)
![Ekran6](Screenshots/EkranResmi2024-05-1109.25.25.png)
![Ekran7](Screenshots/EkranResmi2024-05-1110.28.23.png)
![Ekran8](Screenshots/EkranResmi2024-05-1110.29.51.png)