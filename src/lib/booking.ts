// اعتبارسنجی فرم رزرو و ساخت پیام واتساپ — مشترک بین فرم (کلاینت) و مسیر API (سرور)

import type { BookingInput, Room } from "@/types";
import {
  collapseSpaces,
  formatDateFa,
  formatToman,
  nightsBetween,
  parseIsoDate,
  toLatinDigits,
  toPersianDigits,
  todayIso,
} from "./format";

export interface BookingFormValues {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomSlug: string;
  notes: string;
}

export type BookingField = "name" | "phone" | "checkIn" | "checkOut" | "guests" | "roomSlug" | "notes";
export type BookingErrors = Partial<Record<BookingField | "form", string>>;

export const emptyBookingValues: BookingFormValues = {
  name: "",
  phone: "",
  checkIn: "",
  checkOut: "",
  guests: "2",
  roomSlug: "",
  notes: "",
};

/**
 * یکسان‌سازی شمارهٔ موبایل ایرانی:
 * ارقام فارسی/عربی → لاتین، حذف فاصله و خط تیره، تبدیل +98 / 0098 / 98 / 9xxxxxxxxx به 09xxxxxxxxx
 */
export function normalizePhone(raw: string): string {
  let value = toLatinDigits(raw).replace(/[\s\-().]/g, "");

  if (value.startsWith("+98")) value = `0${value.slice(3)}`;
  else if (value.startsWith("0098")) value = `0${value.slice(4)}`;
  else if (value.startsWith("98") && value.length === 12) value = `0${value.slice(2)}`;
  else if (value.startsWith("9") && value.length === 10) value = `0${value}`;

  return value;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isValidIsoDate(value: string): boolean {
  return ISO_DATE.test(value) && !Number.isNaN(parseIsoDate(value).getTime());
}

export interface BookingValidationResult {
  errors: BookingErrors;
  data?: BookingInput;
}

/** اعتبارسنجی کامل فرم رزرو؛ در صورت نبود خطا، دادهٔ آمادهٔ ارسال به بک‌اند برمی‌گردد */
export function validateBooking(
  values: BookingFormValues,
  rooms: Room[],
  today: string = todayIso(),
): BookingValidationResult {
  const errors: BookingErrors = {};

  // نام و نام خانوادگی
  const name = collapseSpaces(values.name);
  if (name.length < 3) {
    errors.name = "نام و نام خانوادگی را کامل وارد کنید.";
  } else if (name.length > 80) {
    errors.name = "نام و نام خانوادگی حداکثر ۸۰ نویسه است.";
  } else if (!/\p{L}/u.test(name)) {
    errors.name = "نام و نام خانوادگی را کامل وارد کنید.";
  }

  // موبایل ایرانی
  const phone = normalizePhone(values.phone);
  if (phone === "") {
    errors.phone = "شمارهٔ موبایل را وارد کنید.";
  } else if (!/^09\d{9}$/.test(phone)) {
    errors.phone = "شمارهٔ موبایل معتبر نیست؛ نمونه: ۰۹۱۲۳۴۵۶۷۸۹";
  }

  // تاریخ‌ها
  const { checkIn, checkOut } = values;
  const checkInValid = isValidIsoDate(checkIn);
  const checkOutValid = isValidIsoDate(checkOut);

  if (!checkInValid) {
    errors.checkIn = "تاریخ ورود را انتخاب کنید.";
  } else if (checkIn < today) {
    errors.checkIn = "تاریخ ورود نمی‌تواند در گذشته باشد.";
  }

  if (!checkOutValid) {
    errors.checkOut = "تاریخ خروج را انتخاب کنید.";
  } else if (checkInValid && !errors.checkIn) {
    if (checkOut <= checkIn) {
      errors.checkOut = "تاریخ خروج باید بعد از تاریخ ورود باشد.";
    } else if (nightsBetween(checkIn, checkOut) > 30) {
      errors.checkOut = "مدت اقامت در هر درخواست حداکثر ۳۰ شب است؛ برای اقامت طولانی‌تر با هتل تماس بگیرید.";
    }
  } else if (checkInValid && checkOut <= checkIn) {
    errors.checkOut = "تاریخ خروج باید بعد از تاریخ ورود باشد.";
  }

  // اتاق و ظرفیت
  const room = rooms.find((item) => item.slug === values.roomSlug);
  if (!room) {
    errors.roomSlug = "نوع اتاق را انتخاب کنید.";
  }

  const guests = Number(toLatinDigits(values.guests));
  if (!Number.isInteger(guests) || guests < 1) {
    errors.guests = "تعداد مهمانان را انتخاب کنید.";
  } else if (guests > 6) {
    errors.guests = "حداکثر ۶ مهمان برای هر درخواست مجاز است.";
  } else if (room && guests > room.capacity) {
    errors.guests = `ظرفیت این اتاق حداکثر ${toPersianDigits(room.capacity)} نفر است؛ برای جمع بیشتر، سوئیت خانوادگی را انتخاب کنید.`;
  }

  // توضیحات
  const notes = values.notes.trim();
  if (notes.length > 600) {
    errors.notes = "توضیحات حداکثر ۶۰۰ نویسه است.";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    errors,
    data: { name, phone, checkIn, checkOut, guests, roomSlug: values.roomSlug, notes },
  };
}

/**
 * ساخت متن پیام واتساپ برای درخواست رزرو.
 * reference فقط وقتی ست می‌شود که درخواست در سرور ثبت شده باشد.
 */
export function buildBookingMessage(
  data: BookingInput,
  rooms: Room[],
  hotelName: string,
  reference?: string,
): string {
  const room = rooms.find((item) => item.slug === data.roomSlug);
  const nights = Math.max(nightsBetween(data.checkIn, data.checkOut), 0);
  const total = room ? room.pricePerNight * nights : 0;

  const lines = [
    reference
      ? `سلام، درخواست رزرو من در «${hotelName}» ثبت شد.`
      : `سلام، قصد رزرو در «${hotelName}» را دارم و می‌خواهم درخواستم را پیگیری کنم.`,
    ...(reference ? [`کد پیگیری: ${reference}`] : []),
    `نام مهمان: ${data.name}`,
    `شمارهٔ تماس: ${toPersianDigits(data.phone)}`,
    `نوع اتاق: ${room ? room.name : data.roomSlug}`,
    `تاریخ ورود: ${formatDateFa(data.checkIn)}`,
    `تاریخ خروج: ${formatDateFa(data.checkOut)}`,
    `مدت اقامت: ${toPersianDigits(nights)} شب`,
    `تعداد مهمان: ${toPersianDigits(data.guests)} نفر`,
    ...(room ? [`مبلغ تقریبی اقامت: ${formatToman(total)}`] : []),
    ...(data.notes ? [`توضیحات: ${data.notes}`] : []),
    "",
    "لطفاً درخواست را بررسی و تأیید نهایی را اعلام کنید. سپاس.",
  ];

  return lines.join("\n");
}

/** ساخت نشانی واتساپ با شمارهٔ بین‌المللی (بدون +) */
export function buildWhatsAppUrl(whatsapp: string, message: string): string {
  const digits = toLatinDigits(whatsapp).replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
