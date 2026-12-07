import type { LandingPage } from "./types";

type Lang = {
  slug: string;
  name: string; // "Almanca"
  acc: string; // "Almancaya" (dative/target form)
  abl: string; // "Almancadan"
  where: string; // countries where the language is used, for context
  uses: string[]; // typical reasons people need this language
  office?: string; // a matching office, if one exists
};

const LANGS: Lang[] = [
  {
    slug: "almanca-yeminli-tercume",
    name: "Almanca", acc: "Almancaya", abl: "Almancadan",
    where: "Almanya, Avusturya ve İsviçre",
    uses: ["Almanya vize, aile birleşimi ve oturum başvuruları", "Diploma denkliği ve üniversite başvuruları", "Almanya'daki işverenlere sunulacak belgeler", "Ticari sözleşmeler ve teknik dokümanlar"],
    office: "Almanya ve İsviçre'deki ofislerimiz",
  },
  {
    slug: "ingilizce-yeminli-tercume",
    name: "İngilizce", acc: "İngilizceye", abl: "İngilizceden",
    where: "Birleşik Krallık, ABD ve uluslararası kurumlar",
    uses: ["Vize ve göç başvuruları", "Yurtdışı üniversite başvuruları ve akademik belgeler", "Uluslararası ihale ve ticari yazışmalar", "Teknik doküman, makale ve kitap çevirileri"],
    office: "İngiltere ve Amerika'daki ofislerimiz",
  },
  {
    slug: "fransizca-yeminli-tercume",
    name: "Fransızca", acc: "Fransızcaya", abl: "Fransızcadan",
    where: "Fransa, Belçika, İsviçre, Kanada ve birçok Afrika ülkesi",
    uses: ["Fransa ve Belçika vize başvuruları", "İsviçre'de kullanılacak resmî belgeler", "Eğitim ve denklik başvuruları", "Ticari sözleşmeler ve kurumsal yazışmalar"],
    office: "İsviçre ofisimiz",
  },
  {
    slug: "arapca-yeminli-tercume",
    name: "Arapça", acc: "Arapçaya", abl: "Arapçadan",
    where: "Orta Doğu ve Kuzey Afrika ülkeleri",
    uses: ["Körfez ülkelerinde kullanılacak diploma ve iş belgeleri", "Ticari sözleşmeler, faturalar ve ihracat evrakı", "Nüfus ve evlilik belgeleri", "Konsolosluk onaylı belgeler"],
  },
  {
    slug: "rusca-yeminli-tercume",
    name: "Rusça", acc: "Rusçaya", abl: "Rusçadan",
    where: "Rusya ve Bağımsız Devletler Topluluğu ülkeleri",
    uses: ["Oturum ve çalışma izni başvuruları", "Diploma ve öğrenim belgeleri", "Ticari sözleşmeler ve ihracat evrakı", "Nüfus, evlilik ve doğum belgeleri"],
  },
];

function page(l: Lang): LandingPage {
  return {
    slug: l.slug,
    title: `${l.name} Yeminli Tercüme | Önder San Tercüme`,
    description: `${l.name} yeminli ve noter onaylı tercüme: diploma, pasaport, vize evrakı ve sözleşmeler. Belgenizi yükleyin, teklifinizi alın.`,
    kicker: `${l.name} ⇄ Türkçe`,
    h1: `${l.name} yeminli tercüme`,
    intro: `Türkçeden ${l.acc} ve ${l.abl} Türkçeye yeminli, noter onaylı tercüme yapıyoruz. ${l.where} için hazırlanan belgelerinizi resmî kurumların kabul edeceği şekilde teslim ediyoruz.`,
    sections: [
      { h: `${l.name} tercümeye en çok hangi durumlarda ihtiyaç duyulur?`, list: l.uses },
      {
        h: "Hangi onayları sağlıyoruz?",
        p: [
          `${l.name} tercümelerinizi yeminli tercümanlarımız kaşe ve imzalarıyla onaylar. Belgeyi sunacağınız kurum isterse noter onayı, apostil ya da konsolosluk onayı süreçlerini de takip ediyoruz.`,
          ...(l.office ? [`${l.office} sayesinde yurtdışındaki işlemlerinizde de yanınızdayız.`] : []),
        ],
      },
      {
        h: "Nasıl çalışıyoruz?",
        list: [
          "Belgenizi formdan yükleyin ya da WhatsApp'tan gönderin.",
          "Belgeyi inceleyip fiyat ve teslim tarihini e-postayla iletiriz.",
          "Onayınızla tercüme başlar; sorularımızı aynı yazışmadan sorarız.",
          "Yeminli tercüman imzalı, gerekiyorsa noter onaylı tercümenizi teslim ederiz.",
        ],
      },
    ],
    faqs: [
      { q: `${l.name} tercümem için noter onayı gerekir mi?`, a: "Bunu belgeyi sunacağınız kurum belirler. Emin değilseniz formda \"Emin değilim\" seçeneğini işaretleyin, birlikte netleştirelim." },
      { q: "Ücret ve teslim süresi ne kadar?", a: "Belgenin uzunluğuna, konusuna ve istenen onaya göre değişir. Belgenizi yükleyin, inceleyip fiyatı ve teslim tarihini e-postayla iletelim." },
    ],
  };
}

export const LANGUAGE_PAGES: LandingPage[] = LANGS.map(page);
