import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileBookingBar from "@/components/layout/MobileBookingBar";
import { getSiteSettings } from "@/lib/api";
import { siteUrl } from "@/lib/site";

// فونت وزیر (Vazir، متغیر، وزن ۱۰۰ تا ۹۰۰) به‌صورت محلی برای حذف وابستگی به CDN
const vazir = localFont({
  src: [
    {
      path: "../../public/fonts/Vazir-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123b50",
  colorScheme: "light",
};

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const title = site.seoTitle || `${site.name} | ${site.tagline}`;
  const description = site.seoDescription || site.description;

  return {
    metadataBase: siteUrl,
    title: {
      default: title,
      template: `%s | ${site.name}`,
    },
    description,
    applicationName: site.name,
    keywords: [
      "هتل چابهار",
      "اقامتگاه ساحلی چابهار",
      "هتل دریاسر",
      "رزرو هتل چابهار",
      "کوه‌های مریخی",
      "تالاب لیپار",
      "دریای عمان",
    ],
    openGraph: {
      type: "website",
      locale: "fa_IR",
      siteName: site.name,
      title,
      description,
      images: [
        {
          url: site.heroImage,
          width: 1920,
          height: 1280,
          alt: site.heroImageAlt || site.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [site.heroImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const site = await getSiteSettings();

  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="flex min-h-svh flex-col bg-shell font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-full focus:bg-sea-900 focus:px-5 focus:py-2 focus:text-sm focus:text-shell"
        >
          رفتن به محتوای اصلی
        </a>
        <Header name={site.name} tagline={site.tagline} phone={site.phone} phoneHref={site.phoneHref} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer site={site} />
        <MobileBookingBar phone={site.phoneHref} />
      </body>
    </html>
  );
}
