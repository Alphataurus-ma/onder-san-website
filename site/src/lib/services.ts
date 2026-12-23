export type Service = { slug: string; title: string; text: string; icon: string };

/** The services offered on the site. `icon` is inner SVG markup for a 48×48 stroke icon. */
export const SERVICES: Service[] = [
  {
    slug: "noter-onayli-yeminli-tercume",
    title: "Noter Onaylı Yeminli Tercüme",
    text: "Diploma, pasaport, vekâletname ve resmî belgeleriniz için yeminli tercüme; noter, konsolosluk, vilayet ve kaymakamlık onayı.",
    icon: '<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/><circle cx="25" cy="29" r="7"/><path d="M21 35l-2 7 6-3 6 3-2-7"/>',
  },
  {
    slug: "teknik-akademik-kitap-cevirisi",
    title: "Teknik Doküman, Akademik Makale, Kitap Çevirisi",
    text: "Kullanım kılavuzu, şartname, tez, makale ve kitaplar için alanında uzman tercümanlarla çeviri.",
    icon: '<path d="M6 10c6-2 12-2 18 2v28c-6-4-12-4-18-2z"/><path d="M42 10c-6-2-12-2-18 2v28c6-4 12-4 18-2z"/>',
  },
  {
    slug: "sozlesme-hazirlik-destegi",
    title: "Sözleşme Hazırlık Desteği",
    text: "Uluslararası ticari sözleşmelerin hazırlanmasında ve iki dilli metinlerin karşılaştırılmasında destek.",
    icon: '<path d="M10 6h22l6 6v30H10z"/><path d="M16 18h16M16 25h16M16 32h9"/><path d="M28 40l4-4 10-10 3 3-10 10-4 4h-3z"/>',
  },
  {
    slug: "simultane-tercume",
    title: "Simultane Tercüme",
    text: "Toplantı, konferans ve görüşmeler için simultane ve ardıl sözlü tercüme.",
    icon: '<path d="M16 34a12 12 0 0 1 0-20"/><path d="M32 14a12 12 0 0 1 0 20"/><rect x="19" y="12" width="10" height="18" rx="5"/><path d="M24 30v8M18 40h12"/>',
  },
  {
    slug: "vize-danismanlik",
    title: "Vize Danışmanlık",
    text: "Vize başvurusu için gereken belgelerin hazırlanması, tercümesi ve onay süreçlerinde rehberlik.",
    icon: '<rect x="8" y="6" width="28" height="36" rx="3"/><circle cx="22" cy="20" r="6"/><path d="M14 34h16"/><path d="M36 16h4v20h-4"/>',
  },
  {
    slug: "yurtdisi-egitim-danismanligi",
    title: "Yurt Dışı Eğitim Danışmanlığı",
    text: "Yurt dışında okumak isteyenler için program seçimi, başvuru dosyasının hazırlanması, belge tercümesi ve öğrenci vizesi süreçlerinde rehberlik.",
    icon: '<path d="M4 18l20-10 20 10-20 10z"/><path d="M12 22v10c0 3 6 6 12 6s12-3 12-6V22"/><path d="M44 18v12"/>',
  },
  {
    slug: "yurtdisi-misafir-agirlama",
    title: "Yurtdışı Misafir Ağırlama",
    text: "Yabancı iş ortaklarınızın ziyaretlerinde karşılama, eşlik ve sözlü tercüme desteği.",
    icon: '<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c6 6 6 30 0 36M24 6c-6 6-6 30 0 36"/>',
  },
];
