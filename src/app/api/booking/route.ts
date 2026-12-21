import { NextResponse } from "next/server";
import { backendApiBase, getRooms } from "@/lib/api";
import { validateBooking, type BookingErrors, type BookingFormValues } from "@/lib/booking";
import type { ApiErrorBody, BookingConfirmation } from "@/types";

/**
 * مسیر داخلی ثبت درخواست رزرو:
 * مرورگر → /api/booking (اعتبارسنجی دوباره + مخفی‌کردن آدرس بک‌اند) → Laravel POST /api/bookings
 * پاسخ موفق: ۲۰۱ با { data: BookingConfirmation }
 * خطای اعتبارسنجی: ۴۲۲ با { message, errors } (خطاهای فارسی؛ ابتدا از بک‌اند، در نبود آن از اعتبارسنجی محلی)
 */
export const maxDuration = 15;

function asString(value: unknown): string {
  return typeof value === "string" ? value : typeof value === "number" ? String(value) : "";
}

function toErrorPayload(errors: BookingErrors): Record<string, string[]> {
  const payload: Record<string, string[]> = {};
  for (const [key, message] of Object.entries(errors)) {
    if (message) payload[key] = [message];
  }
  return payload;
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ message: "درخواست ارسالی معتبر نیست." }, { status: 400 });
  }

  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const values: BookingFormValues = {
    name: asString(body.name),
    phone: asString(body.phone),
    checkIn: asString(body.checkIn),
    checkOut: asString(body.checkOut),
    guests: asString(body.guests),
    roomSlug: asString(body.roomSlug),
    notes: asString(body.notes),
  };

  // اعتبارسنجی دوباره در سرور با همان قواعد فرم؛ اتاق‌ها از دادهٔ زندهٔ بک‌اند (یا جایگزین محلی) خوانده می‌شوند
  const rooms = await getRooms();
  const { errors, data } = validateBooking(values, rooms);
  if (!data) {
    return NextResponse.json(
      { message: "لطفاً خطاهای فرم را برطرف کنید.", errors: toErrorPayload(errors) },
      { status: 422 },
    );
  }

  try {
    const upstream = await fetch(`${backendApiBase()}/bookings`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(data),
      cache: "no-store",
      signal: AbortSignal.timeout(7000),
    });

    const json = (await upstream.json().catch(() => null)) as
      | (ApiErrorBody & { data?: BookingConfirmation })
      | null;

    if (upstream.status === 201 && json?.data?.reference) {
      return NextResponse.json({ data: json.data, message: json.message }, { status: 201 });
    }

    if (upstream.status === 422 && json) {
      return NextResponse.json(
        {
          message: json.message ?? "اطلاعات واردشده معتبر نیست؛ لطفاً فرم را بازبینی کنید.",
          errors: json.errors ?? {},
        },
        { status: 422 },
      );
    }

    if (upstream.status === 429) {
      return NextResponse.json(
        { message: "تعداد درخواست‌ها زیاد بود؛ لطفاً کمی بعد دوباره تلاش کنید یا در واتساپ پیام دهید." },
        { status: 429 },
      );
    }

    return NextResponse.json(
      { message: "ثبت درخواست در حال حاضر ممکن نیست؛ لطفاً از طریق واتساپ یا تماس تلفنی اقدام کنید." },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { message: "ارتباط با سامانهٔ رزرو برقرار نشد؛ لطفاً از طریق واتساپ یا تماس تلفنی درخواست‌تان را ثبت کنید." },
      { status: 503 },
    );
  }
}
