// نشانی عمومی سایت برای metadataBase، sitemap و JSON-LD
function resolveSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      // آدرس نامعتبر؛ به پیش‌فرض محلی برمی‌گردیم
    }
  }
  return new URL("http://localhost:3000");
}

export const siteUrl: URL = resolveSiteUrl();

// نشانی صفحهٔ ورود مدیر پنل (پنج کلیک روی لوگوی سایت به این‌جا می‌رود)
function resolveAdminLoginUrl(): string {
  const raw = process.env.NEXT_PUBLIC_ADMIN_LOGIN_URL;
  if (raw) {
    try {
      return new URL(raw).toString();
    } catch {
      // آدرس نامعتبر؛ به پیش‌فرض محلی برمی‌گردیم
    }
  }
  return "http://localhost:8000/admin/login";
}

export const adminLoginUrl: string = resolveAdminLoginUrl();
