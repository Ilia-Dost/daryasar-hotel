import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import BookingForm from "@/components/booking/BookingForm";
import SchematicMap from "@/components/contact/SchematicMap";
import { getRooms, getSiteSettings } from "@/lib/api";
import { buildWhatsAppUrl } from "@/lib/booking";

const title = "تماس و رزرو";
const description =
  "ثبت درخواست رزرو اقامت در هتل دریاسَر چابهار و راه‌های تماس: تلفن، واتساپ، ایمیل و نشانی. ثبت فرم به معنی رزرو قطعی نیست؛ تأیید نهایی از طریق واتساپ یا تماس تلفنی انجام می‌شود.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `${title} | هتل دریاسَر`,
    description,
    url: "/contact",
    images: [{ url: "/images/about/coast-road.jpg", alt: "جادهٔ ساحلی چابهار در امتداد دریای عمان" }],
  },
};

/** اسکلت فرم در زمان Suspense (به‌دلیل useSearchParams در فرم رزرو) */
function BookingFormFallback() {
  return (
    <div
      id="booking"
      className="scroll-mt-24 rounded-[1.75rem] border border-sea-900/10 bg-shell p-6 shadow-[0_34px_70px_-48px_rgba(18,59,80,0.55)] sm:p-9"
      aria-busy="true"
    >
      <p className="eyebrow">فرم درخواست رزرو</p>
      <h2 className="mt-4 text-2xl leading-[1.45] sm:text-[1.85rem]">تاریخ‌ها را بگویید، هماهنگی با ما</h2>
      <p className="mt-3 text-sm leading-8 text-mist">در حال آماده‌سازی فرم رزرو…</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2" aria-hidden="true">
        <div className="h-[74px] rounded-2xl bg-sand-50" />
        <div className="h-[74px] rounded-2xl bg-sand-50" />
        <div className="h-[74px] rounded-2xl bg-sand-50" />
        <div className="h-[74px] rounded-2xl bg-sand-50" />
        <div className="h-[74px] rounded-2xl bg-sand-50" />
        <div className="h-[74px] rounded-2xl bg-sand-50" />
        <div className="h-28 rounded-2xl bg-sand-50 sm:col-span-2" />
      </div>
    </div>
  );
}

export default async function ContactPage() {
  const [site, rooms] = await Promise.all([getSiteSettings(), getRooms()]);
  const whatsappUrl = buildWhatsAppUrl(
    site.whatsapp,
    `سلام، برای رزرو اقامت در «${site.name}» راهنمایی می‌خواهم.`,
  );

  return (
    <>
      <PageHero
        eyebrow="تماس و رزرو"
        title="اقامت‌تان را از همین‌جا شروع کنید"
        description="فرم زیر را پر کنید تا درخواست‌تان در پنل پذیرش ثبت شود، یا مستقیم در واتساپ و تلفن با ما هماهنگ کنید. ثبت فرم به‌تنهایی رزرو قطعی نیست؛ پس از بررسی، برای تأیید تاریخ‌ها، نرخ و شرایط با شما تماس می‌گیریم."
        image="/images/about/coast-road.jpg"
        imageAlt="جادهٔ ساحلی چابهار در امتداد دریای عمان"
      />

      <section className="container-page pt-12 sm:pt-16" aria-label="رزرو و راه‌های تماس">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* فرم رزرو */}
          <div className="lg:col-span-7">
            <Suspense fallback={<BookingFormFallback />}>
              <BookingForm site={site} rooms={rooms} />
            </Suspense>
          </div>

          {/* اطلاعات تماس و نقشه */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-[1.75rem] border border-sea-900/10 bg-sand-50 p-6 sm:p-7">
              <p className="eyebrow">راه‌های تماس</p>
              <h2 className="mt-3 text-xl font-bold sm:text-2xl">مستقیم با پذیرش</h2>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sea-900/10 bg-shell text-sea-800">
                    <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-mist">تماس تلفنی</p>
                    <a
                      href={`tel:${site.phoneHref}`}
                      className="mt-0.5 inline-block text-[15px] font-bold text-sea-900 transition-colors hover:text-sea-700"
                    >
                      <bdi dir="ltr">{site.phone}</bdi>
                    </a>
                    <p className="mt-0.5 text-xs leading-6 text-mist">هر روز، ۸ تا ۲۲ (ساعت نمایشی)</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sea-900/10 bg-shell text-sea-800">
                    <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-mist">واتساپ</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link mt-0.5 text-[15px]"
                    >
                      گفت‌وگو در واتساپ
                    </a>
                    <p className="mt-0.5 text-xs leading-6 text-mist">
                      سریع‌ترین راه برای هماهنگی تاریخ‌ها و پرسش دربارهٔ اتاق‌ها
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sea-900/10 bg-shell text-sea-800">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-mist">ایمیل</p>
                    <a
                      href={`mailto:${site.email}`}
                      dir="ltr"
                      className="mt-0.5 block break-all text-[15px] font-bold text-sea-900 transition-colors hover:text-sea-700"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sea-900/10 bg-shell text-sea-800">
                    <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-mist">نشانی</p>
                    <p className="mt-0.5 text-[15px] font-semibold leading-8 text-sea-900">{site.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sea-900/10 bg-shell text-sea-800">
                    <Clock className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-mist">ساعت ورود و خروج</p>
                    <p className="mt-0.5 text-[15px] font-semibold leading-8 text-sea-900">
                      ورود از {site.checkInTime} · خروج تا {site.checkOutTime}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-6">
              <SchematicMap site={site} />
            </div>

            <p className="mt-5 rounded-2xl border border-dashed border-sea-900/15 px-4 py-3 text-xs leading-7 text-mist">
              شمارهٔ تلفن، واتساپ، ایمیل و نشانی این صفحه نمایشی‌اند و در نسخهٔ واقعی با اطلاعات پذیرش هتل جایگزین
              می‌شوند.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
