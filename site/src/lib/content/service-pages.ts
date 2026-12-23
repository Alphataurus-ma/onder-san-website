import type { LandingPage } from "./types";

// Copy for /hizmetler/<slug>. No prices, durations or figures the owner has not given:
// those depend on the document and are quoted per request.
export const SERVICE_PAGES: LandingPage[] = [
  {
    slug: "noter-onayli-yeminli-tercume",
    title: "Noter Onaylı Yeminli Tercüme | Önder San Tercüme",
    description: "Diploma, pasaport, vekâletname ve resmî belgeleriniz için noter onaylı yeminli tercüme; apostil, konsolosluk ve vilayet onayı desteği.",
    kicker: "Resmî belgeler",
    h1: "Noter onaylı yeminli tercüme",
    intro: "Resmî bir kuruma, mahkemeye, üniversiteye ya da yurtdışındaki bir makama sunacağınız belgelerin tercümesi, yeminli tercüman tarafından yapılıp gerektiğinde noter onayından geçirilmelidir. Önder San Tercüme, 1982'den bu yana bu süreci baştan sona yürütüyor.",
    sections: [
      {
        h: "Yeminli tercüme ve noter onayı nedir?",
        p: [
          "Yeminli tercüme, noterde yemin etmiş bir tercümanın yaptığı, kaşesi ve imzasıyla doğruladığı tercümedir. Noter onayında ise noter, tercümenin kendisine yemin etmiş bir tercüman tarafından yapıldığını tasdik eder.",
          "Bazı belgeler için noter onayı yeterlidir; bazıları yurtdışında kullanılacaksa ayrıca apostil ya da konsolosluk onayı gerekir. Hangi onayın gerektiğini belgeyi sunacağınız kurum belirler. Emin değilseniz formda \"Emin değilim\" seçeneğini işaretleyin, sizin için birlikte netleştirelim.",
        ],
      },
      {
        h: "Hangi belgeleri tercüme ediyoruz?",
        list: [
          "Diploma, transkript, denklik ve öğrenci belgeleri",
          "Pasaport, kimlik, nüfus kayıt örneği, doğum ve evlilik belgeleri",
          "Vekâletname, muvafakatname ve noter belgeleri",
          "Mahkeme kararları, dava dosyaları ve adli belgeler",
          "Sabıka kaydı, ikametgâh, sağlık raporu",
          "Şirket evrakı: ticaret sicil gazetesi, imza sirküleri, faaliyet belgesi",
        ],
      },
      {
        h: "Apostil, konsolosluk, vilayet ve kaymakamlık onayı",
        p: [
          "Lahey Sözleşmesi'ne taraf ülkelerde kullanılacak belgeler için apostil şerhi, taraf olmayan ülkeler için ise konsolosluk onayı istenir. Vilayet ve kaymakamlık onayı da belgenin türüne göre süreçte yer alabilir. Bu adımları sizin adınıza takip ediyor, tercümenizi kullanıma hazır şekilde teslim ediyoruz.",
        ],
      },
    ],
    faqs: [
      { q: "Yeminli tercüme ile noter onaylı tercüme arasındaki fark nedir?", a: "Yeminli tercümeyi yeminli tercüman kaşe ve imzasıyla onaylar. Noter onaylı tercümede ayrıca noter, tercümanın imzasını tasdik eder. Hangisinin gerektiğini belgeyi sunacağınız kurum belirler." },
      { q: "Belgenin aslını getirmem gerekiyor mu?", a: "Teklif için belgenin taranmış hali ya da net bir fotoğrafı yeterlidir. Noter onayı aşamasında asıl belge veya onaylı sureti gerekebilir; teklifle birlikte bunu da bildiriyoruz." },
      { q: "Ücret ve teslim süresi ne kadar?", a: "Belgenin dili, uzunluğu ve istenen onay türüne göre değişir. Belgenizi yükleyin, inceleyip fiyatı ve teslim tarihini e-postayla iletelim." },
    ],
  },
  {
    slug: "teknik-akademik-kitap-cevirisi",
    title: "Teknik, Akademik ve Kitap Çevirisi | Önder San Tercüme",
    description: "Kullanım kılavuzu, şartname, tez, makale ve kitaplar için alanında uzman tercümanlarla teknik ve akademik çeviri.",
    kicker: "Uzmanlık gerektiren metinler",
    h1: "Teknik doküman, akademik makale ve kitap çevirisi",
    intro: "Teknik ve akademik metinlerde doğru terim, metnin anlaşılır olmasından daha az önemli değildir. Metninizi, konuyu bilen tercümanlara yönlendiriyor ve terim tutarlılığını baştan sona koruyoruz.",
    sections: [
      {
        h: "Teknik çeviri",
        p: ["Kullanım ve bakım kılavuzları, teknik şartnameler, ihale dosyaları, ürün katalogları, güvenlik bilgi formları ve yazılım arayüzleri gibi metinleri, sektörün kullandığı terimlerle çeviriyoruz. Size ait bir terim listesi ya da önceki çevirileriniz varsa bunları esas alıyoruz."],
      },
      {
        h: "Akademik çeviri",
        p: ["Tez, makale, özet, bildiri ve araştırma raporlarınızı, yayımlanacağı derginin ya da kurumun dil üslubuna uygun şekilde çeviriyoruz. Kaynakça, tablo ve şekil başlıkları da çevirinin parçasıdır."],
      },
      {
        h: "Kitap çevirisi",
        p: ["Roman, deneme, ders kitabı ya da kurumsal yayınlar gibi uzun metinlerde, metnin bütününde aynı üslubu ve terimleri koruyacak şekilde çalışıyoruz. Uzun projelerde teslimatı bölümler halinde planlayabiliriz."],
      },
    ],
    faqs: [
      { q: "Hangi dosya biçimlerini kabul ediyorsunuz?", a: "Word, PDF, Excel ve görsel dosyalar kabul ediyoruz. Düzenlenebilir bir dosya gönderirseniz çeviriyi aynı düzende teslim etmemiz kolaylaşır." },
      { q: "Akademik çevirim yeminli olmak zorunda mı?", a: "Yayın için yapılan çeviriler genelde yeminli olmak zorunda değildir. Bir kuruma resmî olarak sunulacaksa yeminli tercüme ve noter onayı da ekleyebiliriz." },
    ],
  },
  {
    slug: "sozlesme-hazirlik-destegi",
    title: "Sözleşme Çevirisi ve Hazırlık Desteği | Önder San Tercüme",
    description: "Uluslararası ticari sözleşmelerin çevirisi, iki dilli sözleşme hazırlığı ve karşılaştırması için profesyonel tercüme desteği.",
    kicker: "Ticari ve hukuki metinler",
    h1: "Sözleşme hazırlık desteği ve sözleşme çevirisi",
    intro: "Yurtdışı bir iş ortağıyla imzalayacağınız sözleşmede her iki tarafın da aynı şeyi anlaması gerekir. Sözleşmelerinizin çevirisinde ve iki dilli metinlerin hazırlanmasında yanınızdayız.",
    sections: [
      {
        h: "Neler yapıyoruz?",
        list: [
          "Ticari, satış, distribütörlük, kira ve hizmet sözleşmelerinin çevirisi",
          "İki dilli (karşılıklı sütunlu) sözleşme metinlerinin hazırlanması",
          "Mevcut bir çeviri ile asıl metnin karşılaştırılması",
          "Gizlilik sözleşmeleri, vekâletnameler ve şirket kararları",
        ],
      },
      {
        h: "Gizlilik",
        p: ["Sözleşmeler ticari açıdan hassas belgelerdir. Belgeleriniz yalnızca işinizle ilgilenen tercümanla paylaşılır; KVKK kapsamındaki haklarınızı aydınlatma metnimizde bulabilirsiniz."],
      },
    ],
    faqs: [
      { q: "Sözleşmenin hukuki danışmanlığını da yapıyor musunuz?", a: "Biz dil ve tercüme tarafında destek veriyoruz. Sözleşmenin hukuki içeriği için avukatınızla birlikte çalışmanızı öneririz; iki dilli metni avukatınızın onayına uygun şekilde hazırlarız." },
      { q: "Çevrilen sözleşmeye noter onayı alınabilir mi?", a: "Evet. Sözleşme resmî bir işlemde kullanılacaksa yeminli tercüme ve noter onayı ekleyebiliriz." },
    ],
  },
  {
    slug: "simultane-tercume",
    title: "Simultane ve Ardıl Tercüme | Önder San Tercüme",
    description: "Toplantı, konferans, fuar ve iş görüşmeleri için simultane ve ardıl sözlü tercüme hizmeti.",
    kicker: "Sözlü tercüme",
    h1: "Simultane ve ardıl tercüme",
    intro: "Toplantı, konferans, eğitim, fuar ya da iş görüşmenizde konuşmaların anında ve doğru aktarılması için deneyimli sözlü tercümanlarla çalışıyoruz.",
    sections: [
      {
        h: "Simultane mi, ardıl mı?",
        p: [
          "Simultane (eşzamanlı) tercümede tercüman konuşmayı aynı anda aktarır; konferans ve kalabalık toplantılarda kullanılır ve genellikle kabin ve kulaklık sistemi gerektirir.",
          "Ardıl tercümede konuşmacı ara verir, tercüman o bölümü aktarır. İkili görüşmeler, saha ziyaretleri ve küçük toplantılar için uygundur.",
        ],
      },
      {
        h: "Talep ederken bize iletmeniz gerekenler",
        list: ["Etkinliğin tarihi, saati ve süresi", "Yer (şehir ve mekân) ya da çevrim içi platform", "Dil çifti ve katılımcı sayısı", "Konu ve varsa sunum, gündem gibi ön hazırlık dokümanları"],
      },
    ],
    faqs: [
      { q: "Çevrim içi toplantılar için de tercüman sağlıyor musunuz?", a: "Evet. Toplantının yapılacağı platformu ve tarihini iletin, uygun tercümanı planlayalım." },
      { q: "Ne kadar önceden haber vermem gerekir?", a: "Mümkün olduğunca erken bildirmeniz uygun tercümanı ayırmamızı kolaylaştırır. Acil talepler için WhatsApp'tan yazabilirsiniz." },
    ],
  },
  {
    slug: "vize-danismanlik",
    title: "Vize Danışmanlık ve Vize Evrak Tercümesi | Önder San",
    description: "Vize başvurunuz için gereken belgelerin hazırlanması, yeminli tercümesi ve onay süreçlerinde rehberlik.",
    kicker: "Vize başvuruları",
    h1: "Vize danışmanlık ve vize evrakı tercümesi",
    intro: "Vize başvurularında eksik ya da hatalı çevrilmiş bir belge başvurunun gecikmesine yol açabilir. Başvuracağınız ülkenin istediği belgeleri birlikte gözden geçiriyor, tercüme ve onay işlemlerini tamamlıyoruz.",
    sections: [
      {
        h: "Sıkça tercüme edilen vize belgeleri",
        list: ["Banka hesap dökümü ve maaş bordrosu", "SGK hizmet dökümü ve işveren yazısı", "Tapu, araç ruhsatı ve vergi levhası", "Nüfus kayıt örneği, evlilik ve doğum belgeleri", "Öğrenci belgesi, kabul mektubu ve transkript", "Davet mektubu ve sponsor belgeleri"],
      },
      {
        h: "Nasıl ilerliyoruz?",
        p: ["Hangi ülkeye ve hangi vize türüne başvuracağınızı belirtin, elinizdeki belgeleri yükleyin. Tercüme edilmesi gerekenleri ve gerekiyorsa onay türünü belirleyip size teklifle dönüyoruz. Belgelerin güncel listesini her zaman ilgili konsolosluğun ya da başvuru merkezinin duyurusundan kontrol etmenizi öneririz."],
      },
    ],
    faqs: [
      { q: "Vize başvurusunu sizin yerinize yapıyor musunuz?", a: "Belgelerin hazırlanması, tercümesi ve onayı konusunda destek veriyoruz. Başvurunun kendisi ve randevu, ilgili konsolosluk ya da başvuru merkezinin kurallarına göre yapılır." },
      { q: "Vize belgeleri için noter onayı gerekir mi?", a: "Ülkeden ülkeye değişir. Bazı konsolosluklar yeminli tercümeyi yeterli görür, bazıları noter onayı ister. Başvuracağınız ülkeyi belirtirseniz doğru onayı birlikte seçeriz." },
    ],
  },
  {
    slug: "yurtdisi-egitim-danismanligi",
    title: "Yurt Dışı Eğitim Danışmanlığı | Önder San Tercüme",
    description: "Yurt dışında üniversite, yüksek lisans veya dil okulu için program seçimi, başvuru dosyası, belge tercümesi ve öğrenci vizesinde rehberlik.",
    kicker: "Yurt dışında eğitim",
    h1: "Yurt dışı eğitim danışmanlığı",
    intro: "Yurt dışında üniversite, yüksek lisans ya da dil okulu planlıyorsanız, başvurunun en çok zaman alan kısmı belgelerdir: doğru programı seçmek, istenen evrakı eksiksiz hazırlamak, tercüme ve onaylarını zamanında tamamlamak. Önder San Tercüme olarak bu süreçte yanınızdayız.",
    sections: [
      {
        h: "Kimler için?",
        list: [
          "Yurt dışında lisans eğitimi almak isteyen lise öğrencileri ve aileleri",
          "Yüksek lisans ya da doktora başvurusu yapacak mezunlar",
          "Dil okulu, yaz okulu veya değişim programına katılacak öğrenciler",
          "Yurt dışında aldığı diplomayı Türkiye'de kullanacak olanlar",
        ],
      },
      {
        h: "Neler yapıyoruz?",
        list: [
          "Hedeflerinize, bütçenize ve dil seviyenize uygun ülke ve program seçeneklerini birlikte değerlendirme",
          "Okulların istediği belgelerin listesini çıkarma ve başvuru takvimini planlama",
          "Diploma, transkript, öğrenci belgesi ve not dökümlerinin yeminli tercümesi; noter onayı ve apostil",
          "Niyet mektubu, özgeçmiş ve referans mektuplarının çevirisi ve dil açısından gözden geçirilmesi",
          "Kabul sonrası öğrenci vizesi için gereken belgelerin hazırlanması ve tercümesi",
          "Dönüşte diploma denkliği başvurusu için gereken belgelerin tercümesi",
        ],
      },
      {
        h: "Nasıl ilerliyoruz?",
        p: [
          "Önce hangi ülkede, hangi seviyede ve hangi alanda okumak istediğinizi, elinizdeki belgeleri ve takviminizi konuşuyoruz. Ardından başvuru dosyanız için yapılması gerekenleri ve tercüme edilecek belgeleri birlikte belirliyoruz.",
          "Kabul koşulları, son başvuru tarihleri ve istenen belgeler her okulda ve her yıl değişebilir. Bu nedenle her adımı başvurduğunuz okulun ve ilgili konsolosluğun güncel duyurusuna göre planlıyoruz. Kabul kararını okul, vize kararını ise konsolosluk verir; biz başvurunuzun eksiksiz ve doğru hazırlanmasına destek oluyoruz.",
        ],
      },
    ],
    faqs: [
      { q: "Okul kabulü veya vize garantisi veriyor musunuz?", a: "Hayır. Kabul kararını okul, vize kararını ilgili konsolosluk verir. Biz başvuru dosyanızın eksiksiz, doğru tercüme edilmiş ve zamanında hazır olması için destek veriyoruz." },
      { q: "Hangi ülkeler için destek veriyorsunuz?", a: "Başvuracağınız ülkeyi ve okulu belirtin; belgelerin hangi dilde ve hangi onayla istendiğine göre sizinle birlikte yol haritası çıkaralım." },
      { q: "Diploma ve transkriptim için hangi onay gerekir?", a: "Okula ve ülkeye göre değişir. Bazı okullar yeminli tercümeyi yeterli görür; bazıları noter onayı, apostil ya da konsolosluk onayı ister. Okulun istediği onay türünü birlikte netleştiririz." },
      { q: "Ücret ne kadar?", a: "İhtiyacınız olan destek ve tercüme edilecek belgelere göre değişir. Formdan bize kısaca planınızı yazın ve belgelerinizi yükleyin; size teklifle dönelim." },
    ],
  },
  {
    slug: "yurtdisi-misafir-agirlama",
    title: "Yurtdışı Misafir Ağırlama ve Refakat | Önder San Tercüme",
    description: "Yabancı iş ortaklarınızın ziyaretlerinde karşılama, refakat ve sözlü tercüme desteği.",
    kicker: "İş ziyaretleri",
    h1: "Yurtdışı misafir ağırlama ve refakat tercümanlığı",
    intro: "Yurtdışından gelen iş ortaklarınızın ziyaretini dil engeli olmadan geçirmeleri için karşılama, refakat ve sözlü tercüme desteği sağlıyoruz.",
    sections: [
      {
        h: "Neler sağlıyoruz?",
        list: ["Havalimanı ve otel karşılamasında refakat", "Fabrika, tesis ve saha ziyaretlerinde ardıl tercüme", "İş görüşmeleri ve yemeklerde sözlü tercüme", "Ziyaret öncesi ve sonrası yazışmaların çevirisi"],
      },
      {
        h: "Planlama",
        p: ["Ziyaretin tarihlerini, programını, misafirlerinizin dilini ve görüşmelerin konusunu iletin; programa uygun tercümanı planlayalım."],
      },
    ],
    faqs: [
      { q: "Birden fazla gün için tercüman ayırabilir misiniz?", a: "Evet. Ziyaret programını paylaşın, tüm günleri kapsayacak şekilde planlayalım." },
    ],
  },
];
