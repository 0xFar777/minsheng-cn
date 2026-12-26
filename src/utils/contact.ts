export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function mailtoHref(
  email: string,
  subject?: string,
  body?: string,
): string {
  const params: string[] = [];
  const trimmedSubject = subject?.trim();
  const trimmedBody = body?.trim();
  if (trimmedSubject) {
    params.push(`subject=${encodeURIComponent(trimmedSubject)}`);
  }
  if (trimmedBody) {
    params.push(`body=${encodeURIComponent(trimmedBody)}`);
  }
  return params.length > 0
    ? `mailto:${email}?${params.join("&")}`
    : `mailto:${email}`;
}

export async function copyText(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  if (typeof document === "undefined") {
    return false;
  }
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  try {
    textarea.select();
    return Boolean(document.execCommand("copy"));
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}
