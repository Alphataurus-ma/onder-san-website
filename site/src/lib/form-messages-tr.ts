// Turkish wording for the shipped Wix Forms messages (src/wix/forms/*-core.ts and form-store.ts
// write them in English). Applied at render time so the shipped files stay untouched; an
// unknown message falls through unchanged.
const EXACT: Record<string, string> = {
  "Enter a first name.": "Adınızı yazın.",
  "Enter a last name.": "Soyadınızı yazın.",
  "Enter a company name.": "Şirket adını yazın.",
  "Enter an address.": "Adres yazın.",
  "Enter an email address like example@mysite.com.": "Geçerli bir e-posta adresi yazın (örnek: ad@ornek.com).",
  "Enter a phone number.": "Telefon numaranızı yazın.",
  "Enter a valid phone number.": "Geçerli bir telefon numarası yazın.",
  "Phone numbers with this country code aren’t accepted.": "Bu ülke koduyla telefon numarası kabul edilmiyor.",
  "Enter a valid country code.": "Geçerli bir ülke kodu yazın.",
  "Enter a web URL like https://www.example.com.": "Geçerli bir web adresi yazın.",
  "Enter a number.": "Bir sayı yazın.",
  "Choose a date.": "Bir tarih seçin.",
  "Enter a time.": "Bir saat yazın.",
  "Enter a month, day and year.": "Gün, ay ve yılı girin.",
  "Choose an option.": "Bir seçenek seçin.",
  "Check the box to continue.": "Devam etmek için kutuyu işaretleyin.",
  "Upload a file.": "Bir dosya yükleyin.",
  "Enter an answer.": "Bu alanı doldurun.",
  "This field is required.": "Bu alan zorunludur.",
  "Enter a valid answer.": "Geçerli bir yanıt yazın.",
  "The chosen value is not allowed.": "Seçilen değer kabul edilmiyor.",
  "This answer isn't accepted here.": "Bu yanıt kabul edilmiyor.",
  "The spam check did not pass. Please try again.": "Güvenlik doğrulaması geçilemedi. Lütfen tekrar deneyin.",
  "This form no longer exists.": "Bu form artık mevcut değil.",
  "The form could not be loaded. Please try again.": "Form yüklenemedi. Lütfen sayfayı yenileyin.",
  "Could not load the form.": "Form yüklenemedi. Lütfen sayfayı yenileyin.",
  "This form is no longer accepting submissions.": "Bu form şu anda yeni talep kabul etmiyor.",
  "Could not send the form. Please try again.": "Form gönderilemedi. Lütfen tekrar deneyin.",
};

export function tr(message: string | undefined): string | undefined {
  if (!message) return message;
  if (EXACT[message]) return EXACT[message];
  let m = message.match(/^Enter at least (\d+) characters?\.$/);
  if (m) return `En az ${m[1]} karakter yazın.`;
  m = message.match(/^Enter less than (\d+) characters?\.$/);
  if (m) return `En fazla ${m[1]} karakter yazın.`;
  m = message.match(/^Enter between (\d+) and (\d+) characters\.$/);
  if (m) return `${m[1]} ile ${m[2]} karakter arasında yazın.`;
  m = message.match(/^Choose a date from (\S+) on\.$/);
  if (m) return `${m[1]} veya sonrası bir tarih seçin.`;
  if (/^Choose a date (from|up to) /.test(message)) return "Geçerli bir tarih seçin.";
  return message;
}
