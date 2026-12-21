import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import GalleryExplorer from "@/components/gallery/GalleryExplorer";
import CtaBand from "@/components/home/CtaBand";
import { getGallery, getSiteSettings } from "@/lib/api";
import { toPersianDigits } from "@/lib/format";

const title = "گالری تصاویر";
const description =
  "گالری تصاویر هتل دریاسَر: فضاهای هتل، اتاق‌ها، غذاهای دریایی و مناظر چابهار؛ از کوه‌های مریخی و تالاب لیپار تا ساحل صدفی و شب‌های فیتوپلانکتون. تصاویر با مجوز آزاد از ویکی‌مدیا کامنز هستند.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `${title} | هتل دریاسَر`,
    description,
    url: "/gallery",
    images: [{ url: "/images/gallery/boats.jpg", alt: "قایق‌ها در خلیج چابهار" }],
  },
};

export default async function GalleryPage() {
  const [site, items] = await Promise.all([getSiteSettings(), getGallery()]);

  return (
    <>
      <PageHero
        eyebrow="قاب‌های دریاسَر"
        title="گالری تصاویر"
        description="از اتاق و رستوران تا ساحل و تالاب؛ قاب‌هایی از فضای هتل و اطرافش. دسته‌بندی را انتخاب کنید، روی تصویر بزنید و در نمای بزرگ با کلیدهای جهت‌دار ورق بزنید."
        image="/images/gallery/boats.jpg"
        imageAlt="قایق‌های چوبی روی آب‌های آرام خلیج چابهار"
      >
        <p className="text-xs leading-7 text-sand-100/75">
          {toPersianDigits(items.length)} تصویر در {toPersianDigits(4)} دسته‌بندی
        </p>
      </PageHero>

      <section className="container-page pt-12 sm:pt-16" aria-label="گالری تصاویر">
        <GalleryExplorer items={items} />

        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-sand-50 p-5 text-sm leading-8 text-ink/75 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="max-w-3xl">
            <strong className="font-bold text-sea-900">دربارهٔ این تصاویر:</strong> عکس‌ها از ویکی‌مدیا کامنز با مجوز
            آزاد انتخاب شده‌اند و منظره‌ای از چابهار و سواحل مکران را نشان می‌دهند؛ تصویر اختصاصی هتل دریاسَر
            نیستند. فهرست کامل عکاسان، مجوزها و منابع در صفحهٔ اعتبار تصاویر آمده است.
          </p>
          <Link href="/credits" className="btn btn-outline btn-sm shrink-0">
            اعتبار تصاویر
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBand site={site} />
    </>
  );
}
