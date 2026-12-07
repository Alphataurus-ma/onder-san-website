# Önder San Tercüme — Yeni Site Tasarımı

Tarih: 2026-12-02 · Durum: Onaylandı ve uygulandı · 2026-12-07'de dosya kaybı sonrası yeniden yazıldı (son kararlar işlendi)

## 1. Amaç ve neden

Mevcut site (ondersantercume.com, klasik Wix Editor) **beklenen verimi vermiyordu**. Sahibin hedefi:

- **Daha güzel, modern ve ilgi çekici bir tasarım** → ilk bakışta güven, daha çok teklif talebi.
- **Daha düzenli bir dosya akışı** → müşteri belgeyi siteden yükler, sahip inceleyip yanıt verir, iki taraf aynı talep üzerinden yazışır. Önceden bu akış WhatsApp/e-posta/telefon arasında dağınıktı.

Başarı ölçütü: teklif talepleri siteden gelir, her talep belgesiyle birlikte Wix panelinde tek yerde durur, yazışma o talebin altında birikir.

## 2. Firma bilgisi

- Ad: **Önder San Tercüme**, bir yeminli tercümana ait, 1982'den beri.
- Hizmetler: Noter Onaylı Yeminli Tercüme · Teknik Doküman, Akademik Makale, Kitap Çevirisi · Sözleşme Hazırlık Desteği · Simultane Tercüme · Vize Danışmanlık · Yurtdışı Misafir Ağırlama.
- Ofisler: Maidan +90 532 430 14 69 · Dikmen +90 543 430 14 69 · İsviçre +41 79 228 28 00 · Almanya +49 157 3663 7707 · Amerika +1 561 376 9379 · İngiltere +44 7399 460813.
- E-posta: ondermesutsan@gmail.com · WhatsApp: +90 543 430 14 69.

## 3. Hedefler / hedef olmayanlar / başarısızlık sayılacaklar

**Hedefler:** tek sayfada akan modern site; belirgin "Belgeni Gönder" akışı; görünür WhatsApp; sahibin seçtiği logo ve palet; Türkçe, mobil öncelikli.

**Hedef olmayanlar (bu aşamada):** müşteri girişi ve "dosyalarım" sayfası, online ödeme, çok dilli site, blog.

**Başarısızlık sayılacaklar:** belgelerin sitede listelenmesi/linklenmesi; talebin sahibin gözünden kaçması; şablon gibi görünen bir site; mobilde zor dosya yükleme.

## 4. Kısıtlar ve yöntem

- Klasik Editor dışarıdan düzenlenemez → **Wix Headless taşıma** (Astro ön yüz). Taşıma 2026-12-02'de `npx @wix/cli@latest finalize-migration` ile tamamlandı; premium plan, alan adı, müşteriler ve form geçmişi aynı sitede kaldı.
- Wix Chat headless'ta görünmez → sohbet yerine **WhatsApp butonu** ve **Wix Inbox'tan e-posta ile yanıt**.
- Site planı Wix Forms'ta dosya alanına izin vermiyor ve form başına 10 alan sınırı var.

## 5. Yaklaşımlar

| | Yaklaşım | Artı | Eksi |
|---|---|---|---|
| **A (seçildi)** | Kodla yazılmış Wix Headless ön yüz | En özgün görünüm, tam kontrol | İçerik değişikliği için kod gerekir |
| B | Wix Harmony editörü | Sahip kendi düzenler | Hazır bloklarla sınırlı |
| C | Klasik siteyi elle yenilemek | Ayar değişmez | Dışarıdan yapılamaz |

## 6. Çözüm

### 6.1 Sayfalar
- **Ana sayfa (tek sayfa akışı):** giriş (koyu), dil şeridi (sonsuz kayan), güven şeridi, hizmetler (kartlar kendi sayfalarına gider), "En çok çalıştığımız diller", nasıl çalışır, teklif formu, hakkımızda, ofisler ve iletişim, alt bilgi. Kaydırınca beliren animasyonlar; "hareketi azalt" ayarına uyar.
- **Hizmet sayfaları (6):** `/hizmetler/<slug>`.
- **Dil sayfaları (5):** `/diller/<dil>-yeminli-tercume` — Almanca, İngilizce, Fransızca, Arapça, Rusça.
- **SSS:** `/sss`, 11 soru, 3 grup. **KVKK:** `/kvkk` (aydınlatma ve açık rıza metni).
- Metinlerde fiyat, süre ya da rakam uydurulmaz; "belgeye göre değişir, teklifle bildiriyoruz".

### 6.2 Dosya akışı
- Wix Forms formu **"Teklif Talebi"** (10 alan): ad soyad, e-posta, telefon/WhatsApp, hizmet, dil çifti, onay türü, istenen teslim tarihi, belgeleriniz, not, KVKK onayı.
- Belgeler, site planı Forms dosya alanına izin vermediği için **sitenin media-upload altyapısıyla Wix Medya'ya** yüklenir (en fazla 10 dosya, dosya başına 25 MB; PDF, Word, Excel, JPG, PNG, WEBP, HEIC); her dosyanın "ad — bağlantı" satırı forma yazılır. Bir dosya yüklenemezse talep gönderilmez.
- Sahip panelde Wix Forms ve Kişiler altında talebi görür, Inbox'tan e-postayla yanıtlar.
- Hata mesajları Türkçe.

### 6.3 Marka
- **Logo (sahibin seçimi):** "Konuşan bıyık" — lacivert konuşma balonu içinde wayfarer tarzı gözlük ve turuncu bıyık (`design/logos/logo-c-*.svg`). Koyu zeminde krem balonlu sürüm.
- **Renk paleti (sahibin seçimi):** `#012538` lacivert · `#1B768E` petrol mavisi (butonlar) · `#FB9833` turuncu (vurgu; açık zeminde metin olarak kullanılmaz) · `#FCEFEF` açık pembe-beyaz (zemin) · `#4D555B` gri (ikincil metin).
- Başlık fontu Fraunces, metin fontu Wix Madefor Text.

### 6.4 SEO
- Her sayfada başlık, açıklama (≤155 karakter), canonical, Open Graph/Twitter etiketleri, 1200×630 paylaşım görseli (Wix Medya), Google Search Console doğrulama etiketi.
- Yapılandırılmış veri: ProfessionalService (6 hizmet, ofisler, WhatsApp), BreadcrumbList ve FAQPage.
- Eski Editor adresleri (`/blank`, `/blank-1`, `/blank-2`, `/services/*`) 301 ile yeni bölümlere; hem kodda (middleware) hem panelde.
- Her açılış sayfası ayrı `.astro` dosyası: Wix site haritası değişken `[slug]` rotalarını listelemiyor.

## 7. Sahibin kararları (özet)

1. Kurulum: mevcut sitenin headless taşıması.
2. Dosyalar Wix'te kalır.
3. WhatsApp: +90 543 430 14 69.
4. KVKK metnini Claude hazırlar; yayından önce hukukçuya kontrol önerilir. Belgeler iş bitince arşivlenir, silinmez.
5. Wix Forms uygulaması kuruldu (sahip onayı ile).
