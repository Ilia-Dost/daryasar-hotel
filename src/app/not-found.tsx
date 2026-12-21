import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Home, Images } from "lucide-react";
import TideMark from "@/components/ui/TideMark";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد",
  description: "صفحهٔ موردنظر در وب‌سایت هتل دریاسَر پیدا نشد.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-sea-950 text-shell">
      <TideMark className="pointer-events-none absolute -bottom-24 -left-16 h-[26rem] w-[26rem] -rotate-6 text-sand-200/[0.05]" />

      <div className="container-page relative flex min-h-[64svh] flex-col items-center justify-center py-20 text-center sm:py-28">
        <p className="eyebrow eyebrow-light">خطای ۴۰۴</p>
        <p className="mt-4 text-[5.5rem] leading-none font-extrabold text-brass-400/90 sm:text-[8rem]" aria-hidden="true">
          ۴۰۴
        </p>
        <h1 className="mt-4 text-[1.75rem] leading-[1.4] text-shell sm:text-4xl">این صفحه در ساحل گم شد</h1>
        <p className="mt-4 max-w-lg text-[15px] leading-8 text-sand-100/75">
          نشانی‌ای که وارد کردید وجود ندارد یا جابه‌جا شده است. می‌توانید از این‌جا به صفحهٔ نخست، اتاق‌ها یا گالری
          برگردید.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn btn-light">
            <Home className="h-[18px] w-[18px]" aria-hidden="true" />
            صفحهٔ نخست
          </Link>
          <Link href="/rooms" className="btn btn-outline-light">
            <Compass className="h-[18px] w-[18px]" aria-hidden="true" />
            اتاق‌ها و نرخ‌ها
          </Link>
          <Link href="/gallery" className="btn btn-outline-light">
            <Images className="h-[18px] w-[18px]" aria-hidden="true" />
            گالری تصاویر
          </Link>
        </div>

        <Link href="/contact#booking" className="text-link mt-8 text-sm text-brass-400 hover:text-sand-100">
          یا همین حالا درخواست رزرو ثبت کنید
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
