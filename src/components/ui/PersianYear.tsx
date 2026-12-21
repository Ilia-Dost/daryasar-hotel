"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function getSnapshot(): string {
  return new Intl.DateTimeFormat("fa-IR", { year: "numeric", timeZone: "Asia/Tehran" }).format(new Date());
}

function getServerSnapshot(): string {
  return "۱۴۰۵";
}

/**
 * سال جاری شمسی در پابرگ.
 * در رندر استاتیک/هیدریشن مقدار سرور و پس از آن مقدار واقعی مرورگر نمایش داده می‌شود؛
 * بنابراین خروجی استاتیک با گذشت سال کهنه نمی‌شود و هشدار عدم‌تطابق هیدریشن هم رخ نمی‌دهد.
 */
export default function PersianYear() {
  const year = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <>{year}</>;
}
