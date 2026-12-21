"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CalendarDays,
  CircleAlert,
  CircleCheck,
  Clock,
  Info,
  LoaderCircle,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  addDaysIso,
  formatDateFa,
  formatToman,
  nightsBetween,
  toPersianDigits,
  todayIso,
} from "@/lib/format";
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  emptyBookingValues,
  validateBooking,
  type BookingErrors,
  type BookingFormValues,
} from "@/lib/booking";
import { useToday } from "@/lib/use-today";
import type { ApiErrorBody, BookingConfirmation, BookingInput, Room, SiteSettings } from "@/types";

interface BookingFormProps {
  site: SiteSettings;
  rooms: Room[];
}

const FIELD_ORDER = ["name", "phone", "checkIn", "checkOut", "guests", "roomSlug", "notes"] as const;

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function focusField(field: string) {
  document.getElementById(`booking-${field}`)?.focus({ preventScroll: false });
}

/**
 * فرم درخواست رزرو (غیرقطعی):
 * ۱) اعتبارسنجی کامل سمت کلاینت با منطق مشترک src/lib/booking.ts
 * ۲) ارسال به مسیر داخلی /api/booking که آن را به API لاراول می‌فرستد
 * ۳) نمایش کد پیگیری + یادآوری صریح «رزرو قطعی نیست» + لینک واتساپ با پیام آماده
 * ۴) در صورت خطای سرور یا قطع ارتباط، پیام فارسی و راه جایگزین واتساپ/تلفن
 */
export default function BookingForm({ site, rooms }: BookingFormProps) {
  const searchParams = useSearchParams();
  const requestedRoom = searchParams.get("room") ?? "";
  const matchedRoom = rooms.find((room) => room.slug === requestedRoom) ?? null;

  // اگر نشانی با ?room=... عوض شود (مثلاً از صفحهٔ یک اتاق دیگر)، فرم از نو با همان اتاق ساخته می‌شود
  return (
    <BookingFormFields
      key={matchedRoom ? matchedRoom.slug : "no-room-selected"}
      site={site}
      rooms={rooms}
      initialRoom={matchedRoom}
    />
  );
}

interface BookingFormFieldsProps {
  site: SiteSettings;
  rooms: Room[];
  initialRoom: Room | null;
}

function BookingFormFields({ site, rooms, initialRoom }: BookingFormFieldsProps) {
  const [values, setValues] = useState<BookingFormValues>(() => ({
    ...emptyBookingValues,
    roomSlug: initialRoom ? initialRoom.slug : "",
    guests: initialRoom ? String(Math.min(2, initialRoom.capacity)) : "2",
  }));
  const [serverErrors, setServerErrors] = useState<BookingErrors>({});
  const [attempted, setAttempted] = useState(false);
  // تاریخ امروز فقط در کلاینت محاسبه می‌شود تا رندر استاتیک با تقویم مرورگر اختلاف نداشته باشد
  const today = useToday();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [submitted, setSubmitted] = useState<BookingInput | null>(null);
  const successRef = useRef<HTMLElement>(null);

  // خطاهای کلاینت پس از اولین تلاش ارسال، هم‌زمان با اصلاح ورودی‌ها به‌صورت مشتق‌شده به‌روز می‌شوند
  const validation = validateBooking(values, rooms, today || todayIso());
  const errors: BookingErrors = attempted ? { ...serverErrors, ...validation.errors } : serverErrors;

  // پس از ثبت موفق: اسکرول به پنل نتیجه و انتقال فوکوس برای screen reader
  useEffect(() => {
    if (!confirmation) return;
    successRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    successRef.current?.focus({ preventScroll: true });
  }, [confirmation]);

  const selectedRoom = rooms.find((room) => room.slug === values.roomSlug) ?? null;
  const nights = values.checkIn && values.checkOut ? Math.max(nightsBetween(values.checkIn, values.checkOut), 0) : 0;
  const estimate = selectedRoom && nights > 0 ? selectedRoom.pricePerNight * nights : null;
  const guestMax = selectedRoom ? Math.min(selectedRoom.capacity, 6) : 6;
  const guestOptions = Array.from({ length: guestMax }, (_, index) => index + 1);

  // پیام واتساپ مستقیم؛ اگر فرم کامل باشد، جزئیات هم در پیام می‌آید
  const directWhatsApp = buildWhatsAppUrl(
    site.whatsapp,
    validation.data
      ? buildBookingMessage(validation.data, rooms, site.name)
      : `سلام، برای رزرو اقامت در «${site.name}» راهنمایی می‌خواهم.`,
  );

  function updateField(field: keyof BookingFormValues, value: string) {
    setSubmitError(null);
    setServerErrors({});
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      // اگر تاریخ ورود عوض شد و تاریخ خروج دیگر معتبر نبود، یک شب اقامت پیشنهاد می‌شود
      if (field === "checkIn" && value && (!next.checkOut || next.checkOut <= value)) {
        next.checkOut = addDaysIso(value, 1);
      }
      return next;
    });
  }

  function updateRoom(slug: string) {
    setSubmitError(null);
    setServerErrors({});
    setValues((prev) => {
      const room = rooms.find((item) => item.slug === slug);
      const guests = Number(prev.guests) || 1;
      return {
        ...prev,
        roomSlug: slug,
        guests: room ? String(Math.min(Math.max(guests, 1), room.capacity)) : prev.guests,
      };
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setServerErrors({});
    setSubmitError(null);

    const result = validateBooking(values, rooms, today || todayIso());

    if (!result.data) {
      const firstInvalid = FIELD_ORDER.find((field) => result.errors[field]);
      if (firstInvalid) focusField(firstInvalid);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(result.data),
      });
      const body = (await response.json().catch(() => null)) as
        | (ApiErrorBody & { data?: BookingConfirmation })
        | null;

      if (response.status === 201 && body?.data?.reference) {
        setSubmitted(result.data);
        setConfirmation(body.data);
        return;
      }

      if (response.status === 422 && body?.errors) {
        const mapped: BookingErrors = {};
        for (const field of FIELD_ORDER) {
          const message = body.errors[field]?.[0];
          if (message) mapped[field] = message;
        }
        setServerErrors(mapped);
        const firstInvalid = FIELD_ORDER.find((field) => mapped[field]);
        if (firstInvalid) {
          focusField(firstInvalid);
        } else {
          setSubmitError(body.message ?? "اطلاعات واردشده معتبر نیست؛ لطفاً فرم را بازبینی کنید.");
        }
        return;
      }

      if (response.status === 429) {
        setSubmitError(
          "تعداد درخواست‌ها زیاد بود؛ لطفاً کمی بعد دوباره تلاش کنید یا همین حالا در واتساپ پیام دهید.",
        );
        return;
      }

      setSubmitError(
        body?.message ??
          "ثبت درخواست در حال حاضر ممکن نیست؛ لطفاً از طریق واتساپ یا تماس تلفنی درخواست‌تان را ثبت کنید.",
      );
    } catch {
      setSubmitError(
        "ارتباط با سامانهٔ رزرو برقرار نشد؛ اتصال اینترنت را بررسی کنید یا از طریق واتساپ پیام دهید.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setConfirmation(null);
    setSubmitted(null);
    setValues({ ...emptyBookingValues });
    setServerErrors({});
    setAttempted(false);
    setSubmitError(null);
    requestAnimationFrame(() => focusField("name"));
  }

  /* ----------------------------- حالت موفقیت ----------------------------- */
  if (confirmation && submitted) {
    const confirmationMessage = buildBookingMessage(submitted, rooms, site.name, confirmation.reference);
    const confirmationWhatsApp = buildWhatsAppUrl(site.whatsapp, confirmationMessage);

    return (
      <section
        ref={successRef}
        id="booking"
        tabIndex={-1}
        aria-labelledby="booking-success-title"
        className="scroll-mt-24 rounded-[1.75rem] border border-sea-900/10 bg-shell p-6 shadow-[0_34px_70px_-48px_rgba(18,59,80,0.55)] outline-none sm:p-9"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sea-900 text-shell">
            <CircleCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="eyebrow">درخواست ثبت شد</p>
            <h2 id="booking-success-title" className="mt-1 text-2xl leading-[1.5] sm:text-[1.75rem]">
              درخواست شما دریافت شد؛ یک قدم تا تأیید نهایی
            </h2>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-dashed border-brass-500/60 bg-sand-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-mist">کد پیگیری درخواست</p>
            <p className="mt-0.5 text-xl font-extrabold tracking-[0.08em] text-sea-900" dir="ltr">
              <bdi>{confirmation.reference}</bdi>
            </p>
          </div>
          <p className="text-xs leading-6 text-mist sm:max-w-xs sm:text-left">
            این کد را هنگام تماس یا ارسال پیام واتساپ همراه داشته باشید.
          </p>
        </div>

        <dl className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs text-mist">اتاق</dt>
            <dd className="mt-1 text-[15px] font-bold text-sea-900">{confirmation.roomName}</dd>
          </div>
          <div>
            <dt className="text-xs text-mist">تاریخ ورود</dt>
            <dd className="mt-1 text-[15px] font-semibold text-sea-900">{formatDateFa(confirmation.checkIn)}</dd>
          </div>
          <div>
            <dt className="text-xs text-mist">تاریخ خروج</dt>
            <dd className="mt-1 text-[15px] font-semibold text-sea-900">{formatDateFa(confirmation.checkOut)}</dd>
          </div>
          <div>
            <dt className="text-xs text-mist">مدت اقامت</dt>
            <dd className="mt-1 text-[15px] font-semibold text-sea-900">
              {toPersianDigits(confirmation.nights)} شب · {toPersianDigits(confirmation.guests)} مهمان
            </dd>
          </div>
          <div>
            <dt className="text-xs text-mist">مبلغ تقریبی</dt>
            <dd className="mt-1 text-[15px] font-extrabold text-sea-900">{formatToman(confirmation.estimatedTotal)}</dd>
          </div>
          <div>
            <dt className="text-xs text-mist">وضعیت</dt>
            <dd className="mt-1">
              <span className="inline-flex items-center rounded-full border border-brass-500/60 px-3 py-1 text-xs font-semibold text-brass-700">
                {confirmation.statusLabel ?? "در انتظار بررسی"}
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex gap-3 rounded-2xl bg-sand-100/80 p-5 text-sm leading-8 text-ink/85">
          <Info className="mt-1.5 h-5 w-5 shrink-0 text-brass-700" aria-hidden="true" />
          <p>
            <strong className="font-bold text-sea-900">این ثبت، رزرو قطعی نیست.</strong> {site.bookingNotice} برای
            تسریع هماهنگی، کد پیگیری را در واتساپ برای پذیرش بفرستید یا تلفنی تماس بگیرید. پرداخت آنلاین در این
            مرحله انجام نمی‌شود.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={confirmationWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary min-h-12"
          >
            <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
            ارسال کد پیگیری در واتساپ
          </a>
          <a href={`tel:${site.phoneHref}`} className="btn btn-outline min-h-12">
            <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
            تماس با پذیرش
          </a>
          <button type="button" onClick={resetForm} className="btn btn-outline min-h-12">
            <RotateCcw className="h-[18px] w-[18px]" aria-hidden="true" />
            ثبت درخواست دیگر
          </button>
        </div>

        <p className="mt-4 text-xs leading-6 text-mist">
          شمارهٔ واتساپ و تلفن این نمونه نمایشی است و در نسخهٔ واقعی با شمارهٔ پذیرش هتل جایگزین می‌شود.
        </p>
      </section>
    );
  }

  /* ------------------------------- فرم ------------------------------- */
  const errorList = FIELD_ORDER.map((field) => (errors[field] ? { id: `booking-${field}`, message: errors[field] } : null))
    .filter((item): item is { id: string; message: string } => item !== null);

  return (
    <form
      id="booking"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-form-title"
      className="scroll-mt-24 rounded-[1.75rem] border border-sea-900/10 bg-shell p-6 shadow-[0_34px_70px_-48px_rgba(18,59,80,0.55)] sm:p-9"
    >
      <p className="eyebrow">فرم درخواست رزرو</p>
      <h2 id="booking-form-title" className="mt-4 text-2xl leading-[1.45] sm:text-[1.85rem]">
        تاریخ‌ها را بگویید، هماهنگی با ما
      </h2>
      <p className="mt-3 text-sm leading-8 text-ink/75">
        همهٔ موارد به‌جز توضیحات الزامی‌اند. ثبت فرم فقط درخواست شما را به پذیرش هتل می‌رساند؛ رزرو پس از تأیید
        نهایی قطعی می‌شود.
      </p>

      {/* خطای کلی ارسال */}
      {submitError ? (
        <div
          role="alert"
          className="mt-6 flex gap-3 rounded-2xl border border-[#b0443a]/30 bg-[#fff6f4] p-5 text-sm leading-8 text-[#7d2b24]"
        >
          <CircleAlert className="mt-1.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p>{submitError}</p>
            <a href={directWhatsApp} target="_blank" rel="noopener noreferrer" className="text-link mt-3 text-sm">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              ارسال درخواست در واتساپ
            </a>
          </div>
        </div>
      ) : null}

      {/* خلاصهٔ خطاها پس از تلاش برای ارسال */}
      {attempted && errorList.length > 0 ? (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-[#b0443a]/25 bg-[#fff6f4] px-5 py-4 text-sm leading-8 text-[#7d2b24]"
        >
          <p className="font-bold">برای ثبت درخواست، {toPersianDigits(errorList.length)} مورد را اصلاح کنید:</p>
          <ul className="mt-1.5 list-inside list-disc space-y-0.5">
            {errorList.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="underline decoration-[#b0443a]/40 underline-offset-4">
                  {item.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        {/* نام */}
        <div className="sm:col-span-1">
          <label htmlFor="booking-name" className="field-label">
            نام و نام خانوادگی <span className="text-brass-700">*</span>
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder="مثلاً سارا محمدی"
            className="field-input"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "booking-name-error" : undefined}
            aria-required="true"
          />
          {errors.name ? (
            <p id="booking-name-error" className="field-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        {/* موبایل */}
        <div className="sm:col-span-1">
          <label htmlFor="booking-phone" className="field-label">
            شمارهٔ موبایل <span className="text-brass-700">*</span>
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹"
            className="field-input text-left placeholder:text-right"
            value={values.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "booking-phone-error" : "booking-phone-hint"}
            aria-required="true"
          />
          {errors.phone ? (
            <p id="booking-phone-error" className="field-error">
              {errors.phone}
            </p>
          ) : (
            <p id="booking-phone-hint" className="mt-1.5 text-xs leading-6 text-mist">
              ارقام فارسی یا لاتین پذیرفته می‌شود؛ برای هماهنگی در واتساپ به همین شماره پیام می‌دهیم.
            </p>
          )}
        </div>

        {/* تاریخ ورود */}
        <div>
          <label htmlFor="booking-checkIn" className="field-label">
            تاریخ ورود <span className="text-brass-700">*</span>
          </label>
          <input
            id="booking-checkIn"
            name="checkIn"
            type="date"
            dir="ltr"
            min={today || undefined}
            className="field-input text-left"
            value={values.checkIn}
            onChange={(event) => updateField("checkIn", event.target.value)}
            aria-invalid={errors.checkIn ? true : undefined}
            aria-describedby={errors.checkIn ? "booking-checkIn-error" : undefined}
            aria-required="true"
          />
          {errors.checkIn ? (
            <p id="booking-checkIn-error" className="field-error">
              {errors.checkIn}
            </p>
          ) : null}
          {values.checkIn && !errors.checkIn ? (
            <p className="mt-1.5 text-xs leading-6 text-mist">{formatDateFa(values.checkIn)}</p>
          ) : null}
        </div>

        {/* تاریخ خروج */}
        <div>
          <label htmlFor="booking-checkOut" className="field-label">
            تاریخ خروج <span className="text-brass-700">*</span>
          </label>
          <input
            id="booking-checkOut"
            name="checkOut"
            type="date"
            dir="ltr"
            min={values.checkIn ? addDaysIso(values.checkIn, 1) : today || undefined}
            className="field-input text-left"
            value={values.checkOut}
            onChange={(event) => updateField("checkOut", event.target.value)}
            aria-invalid={errors.checkOut ? true : undefined}
            aria-describedby={errors.checkOut ? "booking-checkOut-error" : undefined}
            aria-required="true"
          />
          {errors.checkOut ? (
            <p id="booking-checkOut-error" className="field-error">
              {errors.checkOut}
            </p>
          ) : null}
          {values.checkOut && !errors.checkOut ? (
            <p className="mt-1.5 text-xs leading-6 text-mist">{formatDateFa(values.checkOut)}</p>
          ) : null}
        </div>

        {/* نوع اتاق */}
        <div>
          <label htmlFor="booking-roomSlug" className="field-label">
            نوع اتاق <span className="text-brass-700">*</span>
          </label>
          <select
            id="booking-roomSlug"
            name="roomSlug"
            className="field-input"
            value={values.roomSlug}
            onChange={(event) => updateRoom(event.target.value)}
            aria-invalid={errors.roomSlug ? true : undefined}
            aria-describedby={errors.roomSlug ? "booking-roomSlug-error" : "booking-roomSlug-hint"}
            aria-required="true"
          >
            <option value="">انتخاب کنید…</option>
            {rooms.map((room) => (
              <option key={room.slug} value={room.slug}>
                {room.name} — {toPersianDigits(room.capacity)} نفر
              </option>
            ))}
          </select>
          {errors.roomSlug ? (
            <p id="booking-roomSlug-error" className="field-error">
              {errors.roomSlug}
            </p>
          ) : (
            <p id="booking-roomSlug-hint" className="mt-1.5 text-xs leading-6 text-mist">
              {selectedRoom
                ? `ظرفیت این اتاق حداکثر ${toPersianDigits(selectedRoom.capacity)} نفر است.`
                : "برای دیدن جزئیات هر اتاق به صفحهٔ اتاق‌ها سر بزنید."}
            </p>
          )}
        </div>

        {/* تعداد مهمان */}
        <div>
          <label htmlFor="booking-guests" className="field-label">
            تعداد مهمان <span className="text-brass-700">*</span>
          </label>
          <select
            id="booking-guests"
            name="guests"
            className="field-input"
            value={values.guests}
            onChange={(event) => updateField("guests", event.target.value)}
            aria-invalid={errors.guests ? true : undefined}
            aria-describedby={errors.guests ? "booking-guests-error" : undefined}
            aria-required="true"
          >
            {guestOptions.map((count) => (
              <option key={count} value={String(count)}>
                {toPersianDigits(count)} نفر
              </option>
            ))}
          </select>
          {errors.guests ? (
            <p id="booking-guests-error" className="field-error">
              {errors.guests}
            </p>
          ) : null}
        </div>

        {/* توضیحات */}
        <div className="sm:col-span-2">
          <label htmlFor="booking-notes" className="field-label">
            توضیحات <span className="text-xs font-normal text-mist">(اختیاری)</span>
          </label>
          <textarea
            id="booking-notes"
            name="notes"
            rows={4}
            maxLength={600}
            placeholder="مثلاً ساعت تقریبی رسیدن، نیاز به تخت اضافه یا هر درخواست دیگری…"
            className="field-input"
            value={values.notes}
            onChange={(event) => updateField("notes", event.target.value)}
            aria-invalid={errors.notes ? true : undefined}
            aria-describedby={errors.notes ? "booking-notes-error" : "booking-notes-hint"}
          />
          {errors.notes ? (
            <p id="booking-notes-error" className="field-error">
              {errors.notes}
            </p>
          ) : (
            <p id="booking-notes-hint" className="mt-1.5 text-xs leading-6 text-mist">
              حداکثر ۶۰۰ نویسه · {toPersianDigits(values.notes.length)} نویسه نوشته‌اید.
            </p>
          )}
        </div>
      </div>

      {/* برآورد زنده */}
      <div className="mt-8 rounded-2xl bg-sand-50 p-5 sm:p-6" aria-live="polite">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-700" aria-hidden="true" />
            <div>
              <dt className="text-xs text-mist">مدت اقامت</dt>
              <dd className="mt-0.5 text-[15px] font-bold text-sea-900">
                {nights > 0 ? `${toPersianDigits(nights)} شب` : "—"}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-700" aria-hidden="true" />
            <div>
              <dt className="text-xs text-mist">نرخ هر شب</dt>
              <dd className="mt-0.5 text-[15px] font-bold text-sea-900">
                {selectedRoom ? formatToman(selectedRoom.pricePerNight) : "—"}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Info className="mt-1 h-[18px] w-[18px] shrink-0 text-brass-700" aria-hidden="true" />
            <div>
              <dt className="text-xs text-mist">مبلغ تقریبی اقامت</dt>
              <dd className="mt-0.5 text-[15px] font-extrabold text-sea-900">
                {estimate !== null ? formatToman(estimate) : "—"}
              </dd>
            </div>
          </div>
        </dl>
        <p className="mt-4 border-t border-sea-900/10 pt-4 text-xs leading-7 text-mist">
          مبلغ تقریبی بر اساس نرخ نمایشی هر شب محاسبه می‌شود و پس از تأیید تاریخ‌ها و نرخ توسط هتل نهایی می‌شود؛
          پرداخت آنلاین در این مرحله انجام نمی‌شود.
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
        <button type="submit" disabled={submitting} className="btn btn-primary min-h-12 px-8" aria-busy={submitting}>
          {submitting ? (
            <>
              <LoaderCircle className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
              در حال ثبت درخواست…
            </>
          ) : (
            <>
              <Send className="h-[18px] w-[18px]" aria-hidden="true" />
              ثبت درخواست رزرو
            </>
          )}
        </button>
        <a href={directWhatsApp} target="_blank" rel="noopener noreferrer" className="btn btn-outline min-h-12">
          <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
          گفت‌وگو در واتساپ
        </a>
      </div>

      <p className="mt-5 text-xs leading-7 text-mist">
        با ثبت این فرم، درخواست شما در پنل پذیرش ثبت می‌شود؛{" "}
        <strong className="font-semibold text-sea-900">این ثبت به‌تنهایی رزرو قطعی نیست</strong> و تأیید نهایی از
        طریق واتساپ یا تماس تلفنی انجام می‌گیرد. اگر ترجیح می‌دهید مستقیم هماهنگ کنید،{" "}
        <a href={`tel:${site.phoneHref}`} className="text-link">
          تماس تلفنی
        </a>{" "}
        یا واتساپ در دسترس است.
      </p>
    </form>
  );
}
