import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import TideMark from "@/components/ui/TideMark";
import PersianYear from "@/components/ui/PersianYear";
import { demoBadgeText, demoNotice } from "@/data";
import { mainNav } from "@/lib/nav";
import type { SiteSettings } from "@/types";

export default function Footer({ site }: { site: SiteSettings }) {
  return (
    <footer className="mt-24 bg-sea-950 text-sand-100/80">
      <div className="container-page pt-16 pb-28 md:pt-20 md:pb-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* برند */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <TideMark className="h-10 w-10 text-brass-400" />
              <div>
                <p className="text-xl font-extrabold text-shell">{site.name}</p>
                <p className="text-xs text-sand-100/60">{site.tagline}</p>
              </div>
              <span className="mr-1 inline-flex items-center rounded-full border border-brass-400/50 px-2 py-0.5 text-[10px] font-medium text-brass-400">
                {demoBadgeText}
              </span>
            </div>
            <p className="mt-5 max-w-md text-[15px] leading-8 text-sand-100/70">{site.description}</p>
          </div>

          {/* دسترسی سریع */}
          <nav className="lg:col-span-3" aria-label="پیوندهای پابرگ">
            <h2 className="mb-4 text-sm font-bold text-shell">دسترسی سریع</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] lg:grid-cols-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sand-100/70 transition-colors hover:text-shell">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* تماس */}
          <div className="lg:col-span-4">
            <h2 className="mb-4 text-sm font-bold text-shell">تماس با دریاسَر</h2>
            <ul className="space-y-3.5 text-[15px] leading-7">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-400" aria-hidden="true" />
                <span className="text-sand-100/70">{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-400" aria-hidden="true" />
                <a href={`tel:${site.phoneHref}`} className="text-sand-100/80 transition-colors hover:text-shell">
                  <bdi dir="ltr">{site.phone}</bdi>
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-400" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="text-sand-100/80 transition-colors hover:text-shell" dir="ltr">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-400" aria-hidden="true" />
                <span className="text-sand-100/70">
                  ورود از ساعت {site.checkInTime} · خروج تا ساعت {site.checkOutTime}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* یادآوری نمایشی بودن */}
        <div className="mt-14 rounded-2xl border border-sand-200/15 bg-sand-200/[0.04] p-5 text-sm leading-8 text-sand-200/75 sm:p-6">
          <p className="mb-1.5 text-[13px] font-bold text-brass-400">یادآوری: این یک نمونهٔ نمایشی است</p>
          <p>{demoNotice}</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-sand-200/10 pt-6 text-[13px] text-sand-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <PersianYear /> · {site.name} — پروژهٔ نمایشی
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/credits" className="transition-colors hover:text-sand-100">
              اعتبار تصاویر
            </Link>
            <Link href="/about" className="transition-colors hover:text-sand-100">
              دربارهٔ این نمونه
            </Link>
            <Link href="/contact#booking" className="transition-colors hover:text-sand-100">
              درخواست رزرو
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
