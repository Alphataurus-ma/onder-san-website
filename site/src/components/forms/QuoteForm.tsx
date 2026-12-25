import { useRef, useState } from "react";
import { FORM_ERROR, useWixForm } from "../../hooks/forms/useWixForm";
import type { FormDto, FormFieldDto } from "../../wix/forms/types";
import { uploadMedia } from "../../wix/media-upload/client";
import { resolveUploadTarget } from "../../lib/quote-config";
import {
  ACCEPT_ATTR, MAX_FILES, UPLOAD_POLICY_ID, filesToValue, uploadAll, validateFiles, type UploadedFile,
} from "../../lib/uploads";
import { tr } from "../../lib/form-messages-tr";

type Props = { formId: string; uploadTarget: string; initialForm?: FormDto };

const inputCls =
  "w-full rounded-md border border-border bg-white px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 aria-[invalid=true]:border-destructive";

export default function QuoteForm({ formId, uploadTarget: preferredTarget, initialForm }: Props) {
  const f = useWixForm(formId, { initialForm });
  const uploadTarget = resolveUploadTarget(f.form?.fields, preferredTarget) ?? preferredTarget;
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [uploading, setUploading] = useState(false);
  const cache = useRef(new Map<string, UploadedFile>());
  const formRef = useRef<HTMLFormElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const busy = f.loading || uploading;

  function pickFiles(list: FileList | null) {
    const next = [...files, ...Array.from(list ?? [])];
    setFiles(next);
    setFileError(validateFiles(next));
    if (fileInput.current) fileInput.current.value = "";
  }
  function removeFile(i: number) {
    const next = files.filter((_, j) => j !== i);
    setFiles(next);
    setFileError(validateFiles(next));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const formEl = formRef.current;
    const hasUploadField = f.form?.fields.some((x) => x.target === uploadTarget);
    if (hasUploadField) {
      const problem = validateFiles(files);
      if (problem) { setFileError(problem); return; }
      if (files.length) {
        setUploading(true);
        try {
          const uploaded = await uploadAll(files, (file, mime) =>
            uploadMedia(UPLOAD_POLICY_ID, new File([file], file.name, { type: mime })), cache.current);
          f.setValues((v) => ({ ...v, [uploadTarget]: filesToValue(uploaded) }));
          setFileError("");
        } catch (err) {
          setFileError(err instanceof Error ? err.message : "Dosya yüklenemedi, tekrar deneyin.");
          setUploading(false);
          return;
        }
        setUploading(false);
      }
    }
    await f.submit({ preventDefault() {}, currentTarget: formEl });
  }

  if (f.outcome) {
    if (f.outcome.url) {
      if (f.outcome.newTab) window.open(f.outcome.url);
      else window.location.assign(f.outcome.url);
    }
    const message = f.outcome.message || "Talebiniz alındı. En kısa sürede size dönüş yapacağız.";
    return (
      <div className="rounded-lg bg-white text-foreground p-8 md:p-10" role="status">
        <p className="eyebrow">Teşekkürler</p>
        {message.split("\n").filter(Boolean).map((p, i) => (
          <p key={i} className={i === 0 ? "mt-3 font-display text-3xl font-semibold text-ink" : "mt-3 text-lg"}>{p}</p>
        ))}
        <button type="button" className="mt-8 rounded-control border-2 border-primary text-primary font-bold px-6 py-3 hover:bg-primary hover:text-white transition-colors"
          onClick={() => { f.reset(); setFiles([]); cache.current.clear(); }}>Yeni talep gönder</button>
      </div>
    );
  }
  if (f.errors[FORM_ERROR] && !f.form) {
    return <div className="rounded-lg bg-white p-8 text-destructive" role="alert">{tr(f.errors[FORM_ERROR])}</div>;
  }
  if (!f.form) {
    return (
      <div className="rounded-lg bg-white p-8 space-y-4 animate-pulse" aria-busy="true" aria-label="Form yükleniyor">
        {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-12 rounded-md bg-secondary" />)}
      </div>
    );
  }
  if (f.closed) {
    return <div className="rounded-lg bg-white p-8 text-lg">{f.form.disabledMessage || "Bu form şu anda yeni talep kabul etmiyor."}</div>;
  }

  const form = f.form;
  const step = form.steps[f.step];
  const last = f.step === form.steps.length - 1;
  const fields = form.fields.filter((x) => x.stepId === step.id);
  const mark = (field: FormFieldDto) => {
    if (!field.required || form.requiredIndicator === "NONE") return null;
    const m = form.requiredIndicator === "TEXT" ? " (zorunlu)" : " *";
    return <span className="text-destructive" aria-hidden="true">{m}</span>;
  };
  const label = (field: FormFieldDto, htmlFor?: string) =>
    field.showLabel ? (
      <label htmlFor={htmlFor} className="block font-semibold text-ink mb-1.5">
        {form.requiredIndicatorBefore && mark(field)}{field.label}{!form.requiredIndicatorBefore && mark(field)}
      </label>
    ) : null;
  const help = (field: FormFieldDto) =>
    field.description ? <p className="mt-1.5 text-sm text-muted-foreground">{field.description}</p> : null;
  const err = (target: string) =>
    f.errors[target] ? <p id={`err-${target}`} className="mt-1.5 text-sm font-semibold text-destructive">{tr(f.errors[target])}</p> : null;

  function control(field: FormFieldDto) {
    const id = `q-${field.target}`;
    const common = { id, disabled: field.readOnly, "aria-label": field.showLabel ? undefined : field.label };
    if (field.target === uploadTarget) {
      return (
        <div className="sm:col-span-2" key={field.target}>
          {label(field, `${id}-file`)}
          <div className="rounded-lg border-2 border-dashed border-primary/40 bg-secondary/60 p-5">
            <input ref={fileInput} id={`${id}-file`} type="file" multiple accept={ACCEPT_ATTR} className="sr-only"
              aria-describedby={`err-${field.target} ${id}-help`} onChange={(e) => pickFiles(e.target.files)} />
            <label htmlFor={`${id}-file`} className="inline-flex cursor-pointer rounded-control bg-primary text-white font-bold px-5 py-3 hover:bg-ink transition-colors">
              {files.length ? "Dosya ekle" : "Dosya seç"}
            </label>
            <span id={`${id}-help`} className="ml-3 text-sm text-muted-foreground">{files.length}/{MAX_FILES} dosya</span>
            {files.length > 0 && (
              <ul className="mt-4 space-y-2">
                {files.map((file, i) => (
                  <li key={`${file.name}-${i}`} className="flex items-center justify-between gap-3 rounded-md bg-white px-4 py-2.5">
                    <span className="truncate">{file.name} <span className="text-muted-foreground text-sm">({(file.size / 1048576).toFixed(1)} MB)</span></span>
                    <button type="button" className="text-sm font-semibold text-primary hover:text-ink" onClick={() => removeFile(i)} aria-label={`${file.name} dosyasını kaldır`}>Kaldır</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {help(field)}
          {fileError ? <p id={`err-${field.target}`} className="mt-1.5 text-sm font-semibold text-destructive" role="alert">{fileError}</p>
            : !files.length && err(field.target)}
        </div>
      );
    }
    switch (field.control) {
      case "textarea":
        return (
          <div className="sm:col-span-2" key={field.target}>
            {label(field, id)}
            <textarea {...common} rows={4} placeholder={field.placeholder} className={inputCls} {...f.bind(field.target)} />
            {help(field)}{err(field.target)}
          </div>
        );
      case "select":
        return (
          <div key={field.target}>
            {label(field, id)}
            <select {...common} className={inputCls} {...f.bind(field.target)}>
              <option value="">Seçiniz</option>
              {field.choices.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            {help(field)}{err(field.target)}
          </div>
        );
      case "checkbox":
        return (
          <div className="sm:col-span-2" key={field.target}>
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" name={field.target} id={id} disabled={field.readOnly}
                className="mt-1 h-5 w-5 accent-[var(--color-primary)] shrink-0"
                checked={Boolean(f.values[field.target])}
                onChange={(e) => { const checked = e.target.checked; f.setValues((v) => ({ ...v, [field.target]: checked })); if (f.errors[field.target]) setTimeout(() => f.validate(field.target), 0); }}
                onBlur={() => f.validate(field.target)}
                aria-invalid={f.errors[field.target] ? true : undefined}
                aria-describedby={`err-${field.target}`} />
              <span className="text-[15px]">
                {field.label}{mark(field)}{" "}
                <a href="/kvkk" target="_blank" className="font-semibold text-primary underline">Metni oku</a>
              </span>
            </label>
            {err(field.target)}
          </div>
        );
      case "date": case "time": case "datetime": {
        const type = field.control === "datetime" ? "datetime-local" : field.control;
        return (
          <div key={field.target}>
            {label(field, id)}
            <input {...common} type={type} min={field.validation.minDate} max={field.validation.maxDate} className={inputCls} {...f.bind(field.target)} />
            {help(field)}{err(field.target)}
          </div>
        );
      }
      case "text": case "email": case "url": case "phone": case "number": {
        const type = field.control === "phone" ? "tel" : field.control;
        const auto = field.control === "email" ? "email" : field.control === "phone" ? "tel" : field.identifier === "CONTACTS_FIRST_NAME" ? "name" : undefined;
        return (
          <div key={field.target}>
            {label(field, id)}
            <input {...common} type={type} autoComplete={auto} placeholder={field.placeholder ?? (field.control === "phone" && field.phoneCountry ? "+90 5xx xxx xx xx" : undefined)} className={inputCls} {...f.bind(field.target)} />
            {help(field)}{err(field.target)}
          </div>
        );
      }
      default:
        return (
          <div className="sm:col-span-2 text-sm text-muted-foreground" key={field.target}>
            {field.label}: bu alan sitede doldurulamıyor, lütfen WhatsApp'tan iletin.
          </div>
        );
    }
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="rounded-lg bg-white text-foreground p-6 md:p-9 shadow-2xl shadow-ink/20">
      {form.steps.length > 1 && <p className="eyebrow mb-4">{step.name} · {f.step + 1}/{form.steps.length}</p>}
      <div className="grid sm:grid-cols-2 gap-5">{fields.map(control)}</div>
      {f.errors[FORM_ERROR] && <p className="mt-5 font-semibold text-destructive" role="alert">{tr(f.errors[FORM_ERROR])}</p>}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        {f.step > 0 && <button type="button" onClick={f.previous} className="rounded-control border-2 border-border px-6 py-3.5 font-bold">{form.previousText || "Geri"}</button>}
        {last ? (
          <button type="submit" disabled={busy} className="rounded-control bg-accent text-foreground font-bold px-8 py-4 text-lg hover:bg-ink hover:text-white transition-colors disabled:opacity-60 disabled:cursor-wait">
            {uploading ? "Belgeler yükleniyor…" : f.loading ? "Gönderiliyor…" : form.submitText || "Teklif İste"}
          </button>
        ) : (
          <button type="button" onClick={() => f.next()} className="rounded-control bg-primary text-white font-bold px-8 py-4">{form.nextText || "Devam"}</button>
        )}
      </div>
    </form>
  );
}
