// The quote form, submitted to Netlify Forms. Netlify reads the form from the built HTML at deploy
// time, so the field names below are the submission's columns: renaming one starts a new column.
import { SERVICES } from "./services";

export const QUOTE_FORM_NAME = "teklif";

/** The service choices follow the services on the site, so a new service shows up here too. */
export const SERVICE_CHOICES: readonly string[] = SERVICES.map((s) => s.title);
export const APPROVAL_CHOICES: readonly string[] = ["Yeminli tercüme", "Noter onaylı", "Apostil", "Onay gerekmiyor", "Emin değilim"];

export const KVKK_TEXT =
  "KVKK Aydınlatma Metni'ni okudum; bilgilerimin ve belgelerimin tercüme teklifi ve hizmeti amacıyla işlenmesine ve yurt dışındaki sunucularda saklanmasına açık rıza veriyorum.";

export const THANK_YOU = "Talebiniz alındı.\nBelgenizi inceleyip en kısa sürede e-posta ile size dönüş yapacağız.";

export type QuoteValues = {
  "ad-soyad": string;
  "e-posta": string;
  telefon: string;
  hizmet: string;
  "dil-cifti": string;
  "onay-turu": string;
  "teslim-tarihi": string;
  not: string;
  kvkk: boolean;
};

export const EMPTY_QUOTE: QuoteValues = {
  "ad-soyad": "", "e-posta": "", telefon: "", hizmet: "", "dil-cifti": "", "onay-turu": "", "teslim-tarihi": "", not: "", kvkk: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Turkish error per field; an empty object means the form can be sent. `today` is YYYY-MM-DD. */
export function validateQuote(v: QuoteValues, today: string): Partial<Record<keyof QuoteValues, string>> {
  const e: Partial<Record<keyof QuoteValues, string>> = {};
  if (v["ad-soyad"].trim().length < 2) e["ad-soyad"] = "Adınızı ve soyadınızı yazın.";
  if (!EMAIL_RE.test(v["e-posta"].trim())) e["e-posta"] = "Geçerli bir e-posta adresi yazın (örnek: ad@ornek.com).";
  const digits = v.telefon.replace(/\D/g, "");
  if (v.telefon.trim() && (digits.length < 10 || digits.length > 15)) e.telefon = "Geçerli bir telefon numarası yazın.";
  if (!SERVICE_CHOICES.includes(v.hizmet)) e.hizmet = "Bir hizmet seçin.";
  if (!v["dil-cifti"].trim()) e["dil-cifti"] = "Dil çiftini yazın (örneğin: Almanca → Türkçe).";
  if (v["onay-turu"] && !APPROVAL_CHOICES.includes(v["onay-turu"])) e["onay-turu"] = "Bir seçenek seçin.";
  if (v["teslim-tarihi"] && v["teslim-tarihi"] < today) e["teslim-tarihi"] = "Bugün veya sonrası bir tarih seçin.";
  if (!v.kvkk) e.kvkk = "Devam etmek için kutuyu işaretleyin.";
  return e;
}

/** Today in the visitor's time zone, as YYYY-MM-DD. */
export function todayIso(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
