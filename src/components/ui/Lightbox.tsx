"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  badge?: string;
}

interface LightboxProps {
  items: LightboxItem[];
  /** شمارهٔ تصویر باز؛ null یعنی بسته است */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  label?: string;
}

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';
const faNumber = new Intl.NumberFormat("fa-IR");

/**
 * لایت‌باکس تصاویر با پشتیبانی کامل کیبورد:
 * - Escape بستن
 * - جهت‌ها: در چیدمان راست‌به‌چپ، فلش چپ = تصویر بعدی و فلش راست = تصویر قبلی
 * - Tab / Shift+Tab داخل پنجره می‌ماند
 * - قفل اسکرول صفحه و بازگشت فوکوس به عنصر فراخوان پس از بستن
 */
export default function Lightbox({ items, index, onClose, onIndexChange, label = "نمایش بزرگ تصویر" }: LightboxProps) {
  const open = index !== null && items.length > 0;
  const count = items.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // قفل اسکرول + فوکوس اولیه + بازگرداندن فوکوس هنگام بستن
  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      root.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open]);

  // کلیدهای میان‌بر و نگه‌داشتن فوکوس داخل پنجره
  useEffect(() => {
    if (!open || index === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      // در چیدمان راست‌به‌چپ: فلش چپ → تصویر بعدی، فلش راست → تصویر قبلی
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexChange((index + 1) % count);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexChange((index - 1 + count) % count);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null,
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, index, count, onClose, onIndexChange]);

  if (!open || index === null) return null;

  const item = items[index];
  if (!item) return null;

  const goPrev = () => onIndexChange((index - 1 + count) % count);
  const goNext = () => onIndexChange((index + 1) % count);

  const navButton =
    "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand-200/25 bg-sea-950/60 text-shell backdrop-blur-sm transition-colors hover:border-sand-200/70 hover:bg-sea-900";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[100] flex flex-col bg-sea-950/95 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* نوار بالا */}
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <div className="min-w-0">
          {item.title ? <p className="truncate text-sm font-bold text-shell">{item.title}</p> : null}
          <p className="mt-0.5 text-xs text-sand-100/65" aria-live="polite">
            تصویر {faNumber.format(index + 1)} از {faNumber.format(count)}
            {item.badge ? <span className="mr-2 text-brass-400">· {item.badge}</span> : null}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="بستن نمایش تصویر"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand-200/25 text-shell transition-colors hover:border-sand-200/70 hover:bg-sea-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* تصویر و دکمه‌های ورق‌زدن */}
      <div
        className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 sm:gap-5 sm:px-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <button type="button" onClick={goPrev} aria-label="تصویر قبلی" className={navButton}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <figure key={item.src} className="flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center">
          <div
            className="relative h-[58svh] w-full max-w-5xl sm:h-[64svh]"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 78vw, 96vw"
              className="object-contain"
            />
          </div>
          {item.caption || item.badge ? (
            <figcaption className="mt-3 max-w-2xl px-3 text-center text-[13px] leading-7 text-sand-100/75">
              {item.caption}
            </figcaption>
          ) : null}
        </figure>

        <button type="button" onClick={goNext} aria-label="تصویر بعدی" className={navButton}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* راهنمای کلیدها */}
      <p className="hidden px-8 py-4 text-center text-[11.5px] text-sand-100/45 sm:block">
        بستن با Esc · تصویر بعدی و قبلی با کلیدهای جهت‌دار
      </p>
    </div>
  );
}
