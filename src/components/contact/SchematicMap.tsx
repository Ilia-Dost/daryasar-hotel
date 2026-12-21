import { MapPin } from "lucide-react";
import type { SiteSettings } from "@/types";

/**
 * نقشهٔ شماتیک (SVG درون‌خطی) به‌جای iframe نقشه‌های خارجی:
 * بدون درخواست شبکه به سرویس ثالث، بدون کوکی ردیابی و با متن فارسی خوانا برای screen reader.
 */
export default function SchematicMap({ site }: { site: SiteSettings }) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-[1.5rem] border border-sea-900/10 bg-sand-100">
        <div className="relative aspect-[16/10] w-full">
          <svg
            viewBox="0 0 640 400"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-labelledby="map-title map-desc"
            preserveAspectRatio="xMidYMid slice"
          >
            <title id="map-title">نقشهٔ شماتیک موقعیت هتل دریاسَر در چابهار</title>
            <desc id="map-desc">
              نقشه‌ای ساده و نمایشی: هتل در حاشیهٔ بلوار ساحلی و رو به دریای عمان قرار دارد؛ خیابان دریا در کنار آن
              است. این نقشه دقیق نیست و فقط برای نمایش طراحی است.
            </desc>

            {/* خشکی */}
            <rect width="640" height="400" fill="#f3ecdf" />

            {/* بلوک‌های شهری ساده */}
            <g fill="#e9ddc8" opacity="0.75">
              <rect x="34" y="36" width="92" height="58" rx="10" />
              <rect x="146" y="30" width="74" height="44" rx="8" />
              <rect x="428" y="34" width="78" height="52" rx="10" />
              <rect x="526" y="44" width="74" height="64" rx="10" />
              <rect x="36" y="118" width="82" height="46" rx="9" />
              <rect x="452" y="112" width="110" height="48" rx="10" />
            </g>

            {/* دریای عمان (پایین نقشه) */}
            <path
              d="M0 268 C 110 238, 190 252, 280 262 C 380 274, 470 258, 640 236 L640 400 L0 400 Z"
              fill="#1d6075"
            />
            <path
              d="M0 268 C 110 238, 190 252, 280 262 C 380 274, 470 258, 640 236"
              fill="none"
              stroke="#faf9f6"
              strokeWidth="5"
              opacity="0.65"
            />
            {/* موج‌های تزئینی */}
            <g fill="none" stroke="#faf9f6" strokeLinecap="round" strokeWidth="2" opacity="0.28">
              <path d="M60 312 c 10 -9 20 -9 30 0 s 20 9 30 0 s 20 -9 30 0" />
              <path d="M430 320 c 10 -9 20 -9 30 0 s 20 9 30 0 s 20 -9 30 0" />
              <path d="M250 350 c 10 -9 20 -9 30 0 s 20 9 30 0 s 20 -9 30 0" />
              <path d="M520 290 c 8 -7 16 -7 24 0 s 16 7 24 0" />
            </g>

            {/* بلوار ساحلی */}
            <path
              d="M0 224 C 120 196, 250 214, 360 210 C 460 206, 540 188, 640 176"
              fill="none"
              stroke="#faf9f6"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M0 224 C 120 196, 250 214, 360 210 C 460 206, 540 188, 640 176"
              fill="none"
              stroke="#dccbaa"
              strokeWidth="2.2"
              strokeDasharray="12 12"
            />

            {/* خیابان دریا */}
            <path d="M300 0 C 300 70, 310 130, 322 205" fill="none" stroke="#faf9f6" strokeWidth="14" />
            <path d="M300 0 C 300 70, 310 130, 322 205" fill="none" stroke="#dccbaa" strokeWidth="1.8" strokeDasharray="9 9" />

            {/* برچسب خیابان‌ها */}
            <g fill="#64767d" fontSize="13" fontWeight="600">
              <text x="560" y="214" textAnchor="middle">بلوار ساحلی</text>
              <text x="280" y="92" textAnchor="middle">خیابان دریا</text>
            </g>

            {/* نام دریا */}
            <text x="470" y="372" textAnchor="middle" fill="#faf9f6" fontSize="17" fontWeight="700" opacity="0.9">
              دریای عمان
            </text>

            {/* جهت شمال */}
            <g transform="translate(46 60)">
              <circle r="20" fill="#faf9f6" stroke="#b99a67" strokeWidth="1.5" />
              <path d="M0 -12 L5 4 L0 1 L-5 4 Z" fill="#123b50" />
              <text y="16" textAnchor="middle" fill="#64767d" fontSize="9" fontWeight="700">
                شمال
              </text>
            </g>

            {/* اشاره به مقصدهای اطراف */}
            <g fill="#8a6b3a" fontSize="12" fontWeight="600">
              <text x="30" y="182" textAnchor="start">
                ← به سمت کوه‌های مریخی
              </text>
              <text x="612" y="150" textAnchor="end">
                به سمت اسکله ←
              </text>
            </g>

            {/* نشانگر هتل روی نقشه */}
            <g transform="translate(322 205)">
              <circle r="26" fill="#123b50" opacity="0.12" />
              <circle r="15" fill="#123b50" />
              <circle r="6" fill="#b99a67" />
            </g>
          </svg>

          {/* برچسب HTML هتل برای خوانایی بهتر فارسی */}
          <div className="absolute top-[28%] right-[8%] flex items-center gap-2 rounded-full border border-sea-900/10 bg-shell/95 py-1.5 pr-2 pl-4 text-xs font-bold text-sea-900 shadow-[0_12px_24px_-14px_rgba(18,59,80,0.7)] backdrop-blur-sm sm:text-[13px]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sea-900 text-brass-400">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </span>
            {site.name}
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs leading-7 text-mist">
        نقشهٔ شماتیک و نمایشی است؛ نشانی و موقعیت دقیق هتل پس از راه‌اندازی واقعی روی نقشهٔ رسمی قرار می‌گیرد.
      </p>
    </div>
  );
}
