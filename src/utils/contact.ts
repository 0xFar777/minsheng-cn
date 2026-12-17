import type { Locale } from "@/i18n/config";

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(phone: string, text?: string): string {
  const base = `https://wa.me/${phone.replace(/[^\d]/g, "")}`;
  const trimmed = text?.trim();
  return trimmed ? `${base}?text=${encodeURIComponent(trimmed)}` : base;
}

export function mailtoHref(email: string, subject?: string): string {
  const trimmed = subject?.trim();
  return trimmed
    ? `mailto:${email}?subject=${encodeURIComponent(trimmed)}`
    : `mailto:${email}`;
}

export function buildWhatsappPrefill(
  locale: Locale,
  subject?: string,
): string | undefined {
  const trimmed = subject?.trim();
  if (!trimmed) {
    return undefined;
  }
  switch (locale) {
    case "en":
      return `Hi, I'd like to request a quote / sample for ${trimmed}.`;
    case "vi":
      return `Xin chào, chúng tôi muốn hỏi báo giá và nhận mẫu thử cho ${trimmed}.`;
    case "th":
      return `สวัสดีครับ/ค่ะ ต้องการสอบถามราคาและขอตัวอย่างสินค้า ${trimmed}`;
    case "zh-tw":
      return `您好，我想諮詢「${trimmed}」的報價與打樣。`;
    default:
      return `您好，我想咨询「${trimmed}」的报价与打样。`;
  }
}

export async function copyText(value: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
}
