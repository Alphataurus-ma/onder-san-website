import { useEffect, useRef, useState } from "react";
import {
  ACCEPT_ATTR, FILE_FIELDS, MAX_FILES, MAX_TOTAL_BYTES, mb, shrinkImage, validateFiles,
} from "../../lib/uploads";
import {
  APPROVAL_CHOICES, EMPTY_QUOTE, KVKK_TEXT, QUOTE_FORM_NAME, SERVICE_CHOICES, THANK_YOU,
  todayIso, validateQuote, type QuoteValues,
} from "../../lib/quote-config";

// Rendered to HTML at build time, so Netlify finds this form (data-netlify) with every field,
// including the hidden belge-N file inputs that the submit fills from the picker below.

const inputCls =
  "w-full rounded-md border border-border bg-white px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 aria-[invalid=true]:border-destructive";

type Field = keyof QuoteValues;
type Errors = Partial<Record<Field | "belgeler" | "form", string>>;

export default function QuoteForm() {
  const [values, setValues] = useState<QuoteValues>(EMPTY_QUOTE);
  const [errors, setErrors] = useState<Errors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "preparing" | "sending" | "sent">("idle");
  const [today, setToday] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => setToday(todayIso()), []);
  const busy = status === "preparing" || status === "sending";

  const set = (k: Field, v: string | boolean) => {
    setValues((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };
  const bind = (k: Exclude<Field, "kvkk">) => ({
    name: k,
    id: `q-${k}`,
    value: values[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(k, e.target.value),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `err-${k}` : undefined,
  });

  async function pickFiles(list: FileList | null) {
    const picked = Array.from(list ?? []);
    if (fileInput.current) fileInput.current.value = "";
    if (!picked.length) return;
    setStatus("preparing");
    const shrunk = await Promise.all(picked.map(shrinkImage));
    const next = [...files, ...shrunk];
    setFiles(next);
    setErrors((prev) => ({ ...prev, belgeler: validateFiles(next) || undefined }));
    setStatus("idle");
  }
  function removeFile(i: number) {
    const next = files.filter((_, j) => j !== i);
    setFiles(next);
    setErrors((prev) => ({ ...prev, belgeler: validateFiles(next) || undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || !formRef.current) return;
    const found: Errors = validateQuote(values, today || todayIso());
    const fileProblem = files.length ? validateFiles(files) : "En az bir belge ekleyin.";
    if (fileProblem) found.belgeler = fileProblem;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first === "belgeler" ? "q-belgeler" : `q-${first}`)?.focus();
      return;
    }

    const data = new FormData(formRef.current);
    for (const name of FILE_FIELDS) data.delete(name);
    files.forEach((file, i) => data.append(FILE_FIELDS[i], file, file.name));
    setStatus("sending");
    try {
      // No Content-Type header: the browser sets the multipart boundary itself.
      const res = await fetch("/", { method: "POST", body: data });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setErrors({ form: "Form gönderilemedi. Lütfen tekrar deneyin ya da WhatsApp'tan yazın." });
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-lg bg-white text-foreground p-8 md:p-10" role="status">
        <p className="eyebrow">Teşekkürler</p>
        {THANK_YOU.split("\n").map((p, i) => (
          <p key={i} className={i === 0 ? "mt-3 font-display text-3xl font-semibold text-ink" : "mt-3 text-lg"}>{p}</p>
        ))}
        <button type="button" className="mt-8 rounded-control border-2 border-primary text-primary font-bold px-6 py-3 hover:bg-primary hover:text-white transition-colors"
          onClick={() => { setValues(EMPTY_QUOTE); setFiles([]); setErrors({}); setStatus("idle"); }}>Yeni talep gönder</button>
      </div>
    );
  }

  const label = (k: string, text: string, required = false) => (
    <label htmlFor={`q-${k}`} className="block font-semibold text-ink mb-1.5">
      {text}{required && <span className="text-destructive" aria-hidden="true"> *</span>}
    </label>
  );
  const err = (k: keyof Errors) =>
    errors[k] ? <p id={`err-${k}`} className="mt-1.5 text-sm font-semibold text-destructive" role={k === "belgeler" ? "alert" : undefined}>{errors[k]}</p> : null;
  const total = files.reduce((s, f) => s + f.size, 0);

  return (
    <form ref={formRef} name={QUOTE_FORM_NAME} method="POST" data-netlify="true" netlify-honeypot="bot-field"
      encType="multipart/form-data" noValidate onSubmit={onSubmit}
      className="rounded-lg bg-white text-foreground p-6 md:p-9 shadow-2xl shadow-ink/20">
      <input type="hidden" name="form-name" value={QUOTE_FORM_NAME} />
      <p hidden><label>Bu alanı boş bırakın: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      {FILE_FIELDS.map((name) => <input key={name} type="file" name={name} hidden tabIndex={-1} aria-hidden="true" />)}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          {label("ad-soyad", "Ad soyad", true)}
          <input {...bind("ad-soyad")} type="text" autoComplete="name" className={inputCls} />
          {err("ad-soyad")}
        </div>
        <div>
          {label("e-posta", "E-posta", true)}
          <input {...bind("e-posta")} type="email" autoComplete="email" className={inputCls} />
          {err("e-posta")}
        </div>
        <div>
          {label("telefon", "Telefon / WhatsApp")}
          <input {...bind("telefon")} type="tel" autoComplete="tel" placeholder="+90 5xx xxx xx xx" className={inputCls} />
          {err("telefon")}
        </div>
        <div>
          {label("hizmet", "Hizmet", true)}
          <select {...bind("hizmet")} className={inputCls}>
            <option value="">Seçiniz</option>
            {SERVICE_CHOICES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {err("hizmet")}
        </div>
        <div>
          {label("dil-cifti", "Dil çifti", true)}
          <input {...bind("dil-cifti")} type="text" placeholder="Örneğin: Almanca → Türkçe" className={inputCls} />
          {err("dil-cifti")}
        </div>
        <div>
          {label("onay-turu", "Onay türü")}
          <select {...bind("onay-turu")} className={inputCls}>
            <option value="">Seçiniz</option>
            {APPROVAL_CHOICES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {err("onay-turu")}
        </div>
        <div>
          {label("teslim-tarihi", "İstenen teslim tarihi")}
          <input {...bind("teslim-tarihi")} type="date" min={today || undefined} className={inputCls} />
          {err("teslim-tarihi")}
        </div>

        <div className="sm:col-span-2">
          <p className="block font-semibold text-ink mb-1.5">Belgeleriniz<span className="text-destructive" aria-hidden="true"> *</span></p>
          <div className="rounded-lg border-2 border-dashed border-primary/40 bg-secondary/60 p-5">
            <input ref={fileInput} id="q-belgeler" type="file" multiple accept={ACCEPT_ATTR} className="sr-only"
              aria-describedby="err-belgeler q-belgeler-help" onChange={(e) => pickFiles(e.target.files)} />
            <label htmlFor="q-belgeler" className="inline-flex cursor-pointer rounded-control bg-primary text-white font-bold px-5 py-3 hover:bg-ink transition-colors">
              {files.length ? "Dosya ekle" : "Dosya seç"}
            </label>
            <span id="q-belgeler-help" className="ml-3 text-sm text-muted-foreground">
              {files.length}/{MAX_FILES} dosya · {mb(total)}/{mb(MAX_TOTAL_BYTES)} MB
            </span>
            {status === "preparing" && <p className="mt-3 text-sm text-muted-foreground">Fotoğraflar hazırlanıyor…</p>}
            {files.length > 0 && (
              <ul className="mt-4 space-y-2">
                {files.map((file, i) => (
                  <li key={`${file.name}-${i}`} className="flex items-center justify-between gap-3 rounded-md bg-white px-4 py-2.5">
                    <span className="truncate">{file.name} <span className="text-muted-foreground text-sm">({mb(file.size)} MB)</span></span>
                    <button type="button" className="text-sm font-semibold text-primary hover:text-ink" onClick={() => removeFile(i)} aria-label={`${file.name} dosyasını kaldır`}>Kaldır</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">
            PDF, Word, Excel veya fotoğraf; en fazla {MAX_FILES} dosya, toplam {mb(MAX_TOTAL_BYTES)} MB. Fotoğraflar gönderilmeden önce otomatik küçültülür.
          </p>
          {err("belgeler")}
        </div>

        <div className="sm:col-span-2">
          {label("not", "Notunuz")}
          <textarea {...bind("not")} rows={4} placeholder="Belgeyle ilgili eklemek istedikleriniz" className={inputCls} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" name="kvkk" value="Evet" id="q-kvkk" checked={values.kvkk}
              onChange={(e) => set("kvkk", e.target.checked)}
              className="mt-1 h-5 w-5 accent-[var(--color-primary)] shrink-0"
              aria-invalid={errors.kvkk ? true : undefined} aria-describedby={errors.kvkk ? "err-kvkk" : undefined} />
            <span className="text-[15px]">
              {KVKK_TEXT}<span className="text-destructive" aria-hidden="true"> *</span>{" "}
              <a href="/kvkk" target="_blank" className="font-semibold text-primary underline">Metni oku</a>
            </span>
          </label>
          {err("kvkk")}
        </div>
      </div>

      {errors.form && <p className="mt-5 font-semibold text-destructive" role="alert">{errors.form}</p>}
      <div className="mt-7">
        <button type="submit" disabled={busy} className="rounded-control bg-accent text-foreground font-bold px-8 py-4 text-lg hover:bg-ink hover:text-white transition-colors disabled:opacity-60 disabled:cursor-wait">
          {status === "sending" ? "Gönderiliyor…" : "Teklif İste"}
        </button>
      </div>
    </form>
  );
}
