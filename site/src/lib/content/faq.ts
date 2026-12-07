import type { Faq } from "./types";

// /sss. Process answers only; prices and durations are always quoted per document.
export const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: "Yeminli tercüme ve onaylar",
    items: [
      { q: "Yeminli tercüme nedir?", a: "Noterde yemin etmiş bir tercümanın yaptığı ve kaşe ve imzasıyla doğruladığı tercümedir. Resmî kurumlara sunulan belgelerde genellikle yeminli tercüme istenir." },
      { q: "Noter onaylı tercüme nedir?", a: "Yeminli tercümanın yaptığı tercümede, notere ait onay şerhiyle tercümanın imzasının tasdik edilmesidir. Mahkemeler, bazı kamu kurumları ve konsolosluklar noter onayı isteyebilir." },
      { q: "Apostil nedir, ne zaman gerekir?", a: "Apostil, Lahey Sözleşmesi'ne taraf ülkeler arasında resmî belgelerin geçerliliğini sağlayan onay şerhidir. Belge, sözleşmeye taraf bir ülkede kullanılacaksa istenebilir. Taraf olmayan ülkelerde bunun yerine konsolosluk onayı istenir." },
      { q: "Hangi onayın gerektiğini nasıl bilebilirim?", a: "Belgeyi sunacağınız kurumun talebine bakmak gerekir. Emin değilseniz formda \"Emin değilim\" seçeneğini işaretleyin; belgeyi ve kullanım amacını inceleyip birlikte karar verelim." },
    ],
  },
  {
    title: "Belge gönderme ve teklif",
    items: [
      { q: "Belgemi nasıl gönderirim?", a: "Ana sayfadaki teklif formundan PDF, Word, Excel ya da fotoğraf olarak en fazla 10 dosya yükleyebilirsiniz. Dilerseniz WhatsApp'tan da gönderebilirsiniz." },
      { q: "Fotoğrafını çektiğim belge yeterli mi?", a: "Teklif için okunaklı bir fotoğraf yeterlidir. Tüm sayfaların ve kaşe, imza gibi detayların net göründüğünden emin olun." },
      { q: "Fiyat neye göre belirlenir?", a: "Belgenin dili, uzunluğu, konusu ve istenen onay türüne göre belirlenir. Belgenizi inceledikten sonra size net bir teklif iletiyoruz." },
      { q: "Ne kadar sürede teslim edilir?", a: "Belgenin uzunluğuna ve onay sürecine göre değişir. Teslim tarihini teklifle birlikte bildiriyoruz; acil işleriniz için formda istediğiniz tarihi belirtebilirsiniz." },
    ],
  },
  {
    title: "Gizlilik ve iletişim",
    items: [
      { q: "Belgelerim güvende mi?", a: "Belgeleriniz yalnızca işinizle ilgilenen kişilerle paylaşılır ve KVKK kapsamında korunur. Ayrıntılar KVKK Aydınlatma Metni'nde yer alıyor." },
      { q: "Hangi dillerde hizmet veriyorsunuz?", a: "Uluslararası tercüman ağımızla dünyanın tüm dillerinde hizmet veriyoruz. Dil çiftinizi formda belirtmeniz yeterli." },
      { q: "Yurtdışından hizmet alabilir miyim?", a: "Evet. İsviçre, Almanya, Amerika ve İngiltere'de de ofislerimiz var; belgelerinizi çevrim içi gönderebilirsiniz." },
    ],
  },
];
