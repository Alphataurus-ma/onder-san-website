export const WHATSAPP_NUMBER = "905434301469";
export const WHATSAPP_DISPLAY = "+90 543 430 14 69";
export const DEFAULT_WHATSAPP_MESSAGE = "Merhaba, tercüme için bilgi almak istiyorum.";
export const EMAIL = "info@ondersantercume.com.tr";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type Office = { label: string; country: string; phone: string; tel: string };

export const OFFICES: Office[] = [
  { label: "Maidan", country: "Türkiye", phone: "+90 532 430 14 69", tel: "+905324301469" },
  { label: "Dikmen", country: "Türkiye", phone: "+90 543 430 14 69", tel: "+905434301469" },
  { label: "İsviçre", country: "İsviçre", phone: "+41 79 228 28 00", tel: "+41792282800" },
  { label: "Almanya", country: "Almanya", phone: "+49 157 3663 7707", tel: "+4915736637707" },
  { label: "Amerika", country: "ABD", phone: "+1 561 376 9379", tel: "+15613769379" },
  { label: "İngiltere", country: "Birleşik Krallık", phone: "+44 7399 460813", tel: "+447399460813" },
];
