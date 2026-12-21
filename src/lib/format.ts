// ابزارهای قالب‌بندی عدد و تاریخ فارسی (بدون وابستگی خارجی)

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const faNumber = new Intl.NumberFormat("fa-IR");
const faDate = new Intl.DateTimeFormat("fa-IR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** تبدیل ارقام لاتین یک رشته/عدد به ارقام فارسی */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** تبدیل ارقام فارسی و عربی به لاتین (برای ورودی فرم و محاسبه) */
export function toLatinDigits(input: string): string {
  return input.replace(/[۰-۹٠-٩]/g, (ch) => {
    const code = ch.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

/** عدد با جداکنندهٔ هزارگان فارسی: ۲٬۵۰۰٬۰۰۰ */
export function formatNumber(value: number): string {
  return faNumber.format(value);
}

/** مبلغ به تومان: ۲٬۵۰۰٬۰۰۰ تومان */
export function formatToman(value: number): string {
  return `${formatNumber(value)} تومان`;
}

/** تبدیل تاریخ ISO (YYYY-MM-DD) به تاریخ میلادی UTC */
export function parseIsoDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

/** تاریخ شمسی خوانا: ۲۹ آذر ۱۴۰۵ */
export function formatDateFa(iso: string): string {
  const date = parseIsoDate(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return faDate.format(date);
}

/** تعداد شب بین دو تاریخ ISO */
export function nightsBetween(checkIn: string, checkOut: string): number {
  const a = parseIsoDate(checkIn).getTime();
  const b = parseIsoDate(checkOut).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

/** تاریخ امروز به وقت محلی مرورگر/سرور (YYYY-MM-DD) */
export function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** افزودن روز به تاریخ ISO */
export function addDaysIso(iso: string, days: number): string {
  const date = parseIsoDate(iso);
  if (Number.isNaN(date.getTime())) return iso;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** حذف فاصله‌های اضافه */
export function collapseSpaces(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}
