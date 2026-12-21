import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/booking";
import type { SiteSettings } from "@/types";

/** نوار پایانی صفحهٔ نخست: دعوت به ثبت درخواست رزرو یا گفت‌وگوی مستقیم در واتساپ */
export default function CtaBand({ site }: { site: SiteSettings }) {
  const whatsappUrl = buildWhatsAppUrl(
    site.whatsapp,
    `سلام، برای رزرو اقامت در «${site.name}» راهنمایی می‌خواهم.`,
  );

  return (
    <section className="container-page pt-24 sm:pt-28">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-sea-950 px-6 py-16 text-center text-shell sm:px-12 sm:py-20 lg:py-24">
        <Image
          src="/images/gallery/boats.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="(min-width: 1024px) 76vw, 100vw"
          className="-z-10 object-cover opacity-25"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(11,38,52,0.94)_0%,rgba(11,38,52,0.72)_100%)]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-2xl">
          <p className="eyebrow eyebrow-light justify-center">رزرو اقامت</p>
          <h2 className="mt-4 text-[1.8rem] leading-[1.4] text-shell sm:text-4xl sm:leading-[1.35]">
            اقامت بعدی‌ات را کنار دریا بگذار
          </h2>
          <p className="mt-5 text-[15.5px] leading-9 text-sand-100/80">
            تاریخ‌ها و نوع اتاق را انتخاب کنید؛ درخواست‌تان را ثبت می‌کنیم و برای تأیید نهایی، در واتساپ یا
            تلفن با شما هماهنگ می‌شویم. ثبت درخواست به‌تنهایی به معنی رزرو قطعی نیست.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact#booking" className="btn btn-light">
              <CalendarDays className="h-[18px] w-[18px]" aria-hidden="true" />
              ثبت درخواست رزرو
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
              گفت‌وگو در واتساپ
            </a>
          </div>

          <p className="mt-6 text-xs leading-7 text-sand-100/60">
            شمارهٔ واتساپ این نمونه نمایشی است و در نسخهٔ واقعی با شمارهٔ پذیرش هتل جایگزین می‌شود.
          </p>
        </div>
      </div>
    </section>
  );
}
