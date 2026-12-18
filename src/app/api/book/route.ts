import { NextRequest, NextResponse } from "next/server";

type BookingPayload = {
  planId: string;
  planName: string;
  vehicleType: string;
  price: number | null;
  name: string;
  mobile: string;
  vehicleModel: string;
  society: string;
  flatNumber: string;
  date: string;
  slot: string;
};

function isValidPayload(body: unknown): body is BookingPayload {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.planId === "string" &&
    typeof b.planName === "string" &&
    typeof b.vehicleType === "string" &&
    typeof b.name === "string" &&
    b.name.trim().length > 0 &&
    typeof b.mobile === "string" &&
    b.mobile.trim().length > 0 &&
    typeof b.society === "string" &&
    b.society.trim().length > 0 &&
    typeof b.flatNumber === "string" &&
    b.flatNumber.trim().length > 0 &&
    typeof b.date === "string" &&
    b.date.trim().length > 0 &&
    typeof b.slot === "string" &&
    b.slot.trim().length > 0
  );
}

// Logs the booking via a Google Apps Script Web App bound to the Sheet
// (Extensions > Apps Script > doPost > deploy as Web App). Chosen over a
// service-account key because this Google Cloud project's org policy blocks
// service account key creation and can't be overridden from this account.
async function appendBookingToSheet(booking: BookingPayload) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (!scriptUrl) {
    throw new Error("Google Apps Script URL is not configured");
  }

  // Apps Script Web Apps respond 302 (redirecting to a one-time output URL)
  // when the request executed successfully — doPost has already run and
  // written the row by the time this status comes back, so we don't need to
  // follow it. A script exception instead comes back as 200 with an HTML
  // "Error" page, which is why we check for 302 specifically rather than `ok`.
  const res = await fetch(scriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
    redirect: "manual",
  });

  if (res.status !== 302) {
    throw new Error(`Apps Script responded with ${res.status}`);
  }
}

// Sends a WhatsApp notification to the business number via Gupshup's template
// message API. No-ops until GUPSHUP_* env vars exist, so the booking flow
// works on Sheets alone until the WhatsApp Business template is approved.
async function sendWhatsAppNotification(booking: BookingPayload) {
  const apiKey = process.env.GUPSHUP_API_KEY;
  const appName = process.env.GUPSHUP_APP_NAME;
  const source = process.env.GUPSHUP_SOURCE_NUMBER;
  const templateId = process.env.GUPSHUP_TEMPLATE_ID;
  const destination = process.env.GUPSHUP_NOTIFY_NUMBER;
  if (!apiKey || !appName || !source || !templateId || !destination) return;

  try {
    const body = new URLSearchParams({
      channel: "whatsapp",
      source,
      destination,
      "src.name": appName,
      // Order must match the approved WhatsApp template's placeholders.
      template: JSON.stringify({
        id: templateId,
        params: [
          booking.name,
          booking.mobile,
          booking.planName,
          booking.vehicleType,
          `${booking.society}, ${booking.flatNumber}`,
          booking.date,
          booking.slot,
        ],
      }),
    });

    await fetch("https://api.gupshup.io/wa/api/v1/template/msg", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        apikey: apiKey,
      },
      body,
    });
  } catch (err) {
    console.error("WhatsApp notification failed", err);
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json({ error: "Missing required booking fields" }, { status: 400 });
  }

  try {
    await appendBookingToSheet(body);
  } catch (err) {
    console.error("Failed to log booking to Google Sheets", err);
    return NextResponse.json({ error: "Could not save booking" }, { status: 500 });
  }

  await sendWhatsAppNotification(body);

  return NextResponse.json({ ok: true });
}
