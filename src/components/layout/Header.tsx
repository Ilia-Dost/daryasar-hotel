"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { CalendarDays, Menu, Phone, X } from "lucide-react";
import TideMark from "@/components/ui/TideMark";
import { demoBadgeText } from "@/data";
import { isNavActive, mainNav } from "@/lib/nav";
import { adminLoginUrl } from "@/lib/site";

// پنج کلیک پیاپی روی نشان هتل → ورود به صفحهٔ ورود مدیر پنل
const ADMIN_CLICK_COUNT = 5;
const ADMIN_CLICK_WINDOW_MS = 3000;

interface HeaderProps {
  name: string;
  tagline: string;
  phone: string;
  phoneHref: string;
}

export default function Header({ name, tagline, phone, phoneHref }: HeaderProps) {
  const pathname = usePathname();
  // مسیری که منو در آن باز شده است؛ با تغییر مسیر، منو خودکار بسته می‌شود (بدون نیاز به effect)
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const closeMenu = () => setOpenPath(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const logoTimesRef = useRef<number[]>([]);

  // پنج کلیک پیاپی (با فاصلهٔ حداکثر ۳ ثانیه) روی لوگو، به‌جای صفحهٔ نخست، به صفحهٔ ورود مدیر می‌رود
  function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    closeMenu();
    const now = Date.now();
    const recent = [
      ...logoTimesRef.current.filter((time) => now - time <= ADMIN_CLICK_WINDOW_MS),
      now,
    ];

    if (recent.length >= ADMIN_CLICK_COUNT) {
      event.preventDefault();
      logoTimesRef.current = [];
      window.location.assign(adminLoginUrl);
      return;
    }

    logoTimesRef.current = recent;
  }

  // در حالت باز: Escape می‌بندد، فوکوس برمی‌گردد و اسکرول صفحه قفل می‌شود
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        toggleRef.current?.focus();
      }
    };

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-sea-900/10 bg-shell/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-3 lg:h-20">
        {/* نشان و نام */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${name} — صفحهٔ نخست`}
        >
          <TideMark className="h-9 w-9 text-sea-900" />
          <span className="flex flex-col leading-tight">
            <span className="text-[19px] font-extrabold text-sea-900 lg:text-xl">{name}</span>
            <span className="hidden text-[11px] font-medium text-mist 2xl:block">{tagline}</span>
          </span>
          <span className="mr-1 inline-flex items-center rounded-full border border-brass-500/70 px-2 py-0.5 text-[10px] font-medium leading-5 text-brass-700">
            {demoBadgeText}
          </span>
        </Link>

        {/* ناوبری دسکتاپ */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="ناوبری اصلی">
          {mainNav.map((item) => {
            const active = isNavActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-[15px] transition-colors ${
                  active
                    ? "bg-sand-200/70 font-bold text-sea-900"
                    : "text-ink/75 hover:bg-sand-100 hover:text-sea-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact#booking" className="btn btn-primary btn-sm hidden lg:inline-flex">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            رزرو اقامت
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sea-900/15 text-sea-900 transition-colors hover:bg-sand-100 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "بستن منوی ناوبری" : "باز کردن منوی ناوبری"}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* منوی موبایل */}
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-sea-900/10 bg-shell shadow-[0_28px_44px_-26px_rgba(18,59,80,0.4)] lg:hidden"
        >
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="ناوبری موبایل">
            {mainNav.map((item) => {
              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors ${
                    active ? "bg-sand-100 font-bold text-sea-900" : "text-ink/85 hover:bg-sand-50"
                  }`}
                >
                  {item.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-brass-500" aria-hidden="true" />}
                </Link>
              );
            })}

            <div className="mt-3 flex items-center gap-2.5 border-t border-sea-900/10 pt-4">
              <Link href="/contact#booking" onClick={closeMenu} className="btn btn-primary flex-1">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                رزرو اقامت
              </Link>
              <a href={`tel:${phoneHref}`} className="btn btn-outline" aria-label={`تماس با شمارهٔ ${phone}`}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                تماس
              </a>
            </div>
            <p className="px-1 pt-2 text-xs leading-6 text-mist">
              نسخهٔ نمایشی سایت؛ ثبت درخواست به معنی رزرو قطعی نیست.
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
