# Marvel Güç Simülatörü v2.1

VS Code Live Server ile kurulum gerektirmeden doğrudan çalışan modüler Marvel dövüş simülatörü.

## Kurulum ve Çalıştırma
1. `Marvel-Guc-Simulatoru-v2.1.zip` arşivini bir klasöre çıkartın.
2. VS Code içinde **File → Open Folder** diyerek çıkarttığınız `Marvel-Guc-Simulatoru-v2.1` klasörünü seçin.
3. Sol menüdeki `index.html` dosyasına sağ tıklayıp **Open with Live Server** deyin.

## Dosya Yapısı (12 Modüler Dosya)
- `index.html` — Ana arayüz, MG SVG favicon (konsolda 404 yok), Rubik font ve modal yapıları
- `style.css` — Canlı Marvel çizgi roman paleti, keskin dış hatlı (outlined) Rubik tipografi, 9:16 Shorts modu
- `README.md` — Kurulum ve sürüm notları
- `data/characters.js` — 37 karakter ve 141 form verisi
- `data/i18n.js` — TR / EN dil sözlüğü ve `tr-TR` yerel büyük harf uyumu
- `data/matchups.js` — 8 tematik arena, 12 ikonik derbi ve 16 counter kuralı
- `js/audio.js` — Web Audio API tabanlı sentetik ses efektleri (dış MP3 gerektirmez)
- `js/effects.js` — Canvas parçacık, ışın, şimşek, şok dalgası, ekran sarsıntısı ve onomatopoeia pop-up efektleri
- `js/models.js` — Karakter arketiplerine göre dinamik çizilen Canvas silüet modelleri
- `js/engine.js` — Denge hesabı, 16 counter kuralı, arena bonusları, manuel güç çarpanları ve canlı savaş motoru
- `js/tournament.js` — 8'li eleme turnuva ağacı (Çeyrek Final → Yarı Final → Final)
- `js/ui.js` — Çift filtreleme, 12 derbi, özel karakter oluşturucu (`localStorage`), 9:16 Shorts kayıt modu ve PNG KO kartı dışa aktarma

## v2.1 Yenilikleri
- **Rubik + Keskin Dış Hat (Outlined Text):** Bulanıklaşmayan `paint-order: stroke fill` metin sistemi
- **MG SVG Favicon:** F12 konsolundaki `favicon.ico` 404 hatası giderildi
- **tr-TR Büyük Harf Uyumu:** `i → İ`, `ı → I` dönüşümleri yerel kurallara bağlandı
- **Hamle Bandı & Pop-Up Efektleri:** Dağınık dövüş günlüğü yerine akıcı canlı hamle bandı ve çizgi roman patlama yazıları
- **9:16 Shorts Modu & Video Kaydı:** Dikey içerik üretimi için tek tık geçiş ve desteklenen tarayıcılarda WebM kayıt
- **PNG KO Kartı:** Maç sonunda tek tıkla indirilebilir özet kartı
