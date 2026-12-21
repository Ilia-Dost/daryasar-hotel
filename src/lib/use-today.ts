"use client";

import { useSyncExternalStore } from "react";
import { todayIso } from "@/lib/format";

// مقدار ثابت بین اسنپ‌شات‌ها (رشته) تا useSyncExternalStore دچار حلقهٔ بی‌پایان نشود
const subscribe = () => () => {};
let cached = "";

function getSnapshot(): string {
  const iso = todayIso();
  if (iso !== cached) cached = iso;
  return cached;
}

function getServerSnapshot(): string {
  return "";
}

/**
 * تاریخ امروز مرورگر (YYYY-MM-DD) به‌صورت ایمن برای رندر استاتیک:
 * در سرور و هیدریشن اولیه رشتهٔ خالی برمی‌گرداند و بلافاصله پس از هیدریشن مقدار واقعی را می‌دهد.
 * برای min تقویم و مقایسهٔ تاریخ‌ها؛ بدون setState در effect و بدون هشدار عدم‌تطابق هیدریشن.
 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
