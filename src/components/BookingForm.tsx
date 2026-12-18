"use client";

import { useState } from "react";
import { vehicleTypes, type VehicleType } from "@/lib/pricingData";
import {
  allPlans,
  findPlan,
  generateTimeSlots,
  maxDateValue,
  todayDateValue,
} from "@/lib/booking";

type Props = {
  initialPlanId: string;
  initialVehicleType: VehicleType;
};

type FormState = {
  planId: string;
  vehicleType: VehicleType;
  name: string;
  mobile: string;
  vehicleModel: string;
  society: string;
  flatNumber: string;
  date: string;
  slot: string;
};

export function BookingForm({ initialPlanId, initialVehicleType }: Props) {
  const [form, setForm] = useState<FormState>({
    planId: initialPlanId,
    vehicleType: initialVehicleType,
    name: "",
    mobile: "",
    vehicleModel: "",
    society: "",
    flatNumber: "",
    date: todayDateValue(),
    slot: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const plan = findPlan(form.planId) ?? allPlans[0];
  const price = plan.prices[form.vehicleType];
  const timeSlots = generateTimeSlots(plan.id === "insta-pro" ? 60 : 30);

  const update = <K extends keyof FormState>(field: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.society.trim() || !form.flatNumber.trim()) {
      setError("Name, mobile number, society, and flat/tower number are required.");
      return;
    }
    if (!/^[0-9+\s-]{7,15}$/.test(form.mobile.trim())) {
      setError("Enter a valid mobile number.");
      return;
    }
    if (!form.date || !form.slot) {
      setError("Pick a date and a time slot.");
      return;
    }

    setError(null);
    setStatus("submitting");

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: plan.id,
          planName: plan.name,
          vehicleType: form.vehicleType,
          price,
          name: form.name.trim(),
          mobile: form.mobile.trim(),
          vehicleModel: form.vehicleModel.trim(),
          society: form.society.trim(),
          flatNumber: form.flatNumber.trim(),
          date: form.date,
          slot: form.slot,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("Something went wrong sending your request. Please try again, or WhatsApp us directly.");
    }
  };

  if (status === "done") {
    return (
      <div className="rounded-[20px] bg-sand px-8 py-12 text-center">
        <div className="font-serif text-2xl text-ink">Request received.</div>
        <p className="mt-3 text-body">
          Thanks, {form.name.split(" ")[0]} — we&rsquo;ll confirm your {plan.name} slot on{" "}
          {form.date} at {form.slot} by calling or WhatsApping you on {form.mobile}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
      <div className="rounded-[16px] border border-ink/15 bg-sand px-5 py-4">
        <div className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          {plan.name}
        </div>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="text-sm text-body">{plan.tagline}</span>
          <span className="font-serif text-xl text-ink">
            {price === null ? (
              "N/A for this vehicle"
            ) : (
              <>
                {plan.strikePrices?.[form.vehicleType] && (
                  <span className="mr-2 text-base text-muted line-through">
                    ₹{plan.strikePrices[form.vehicleType]}
                  </span>
                )}
                ₹{price}
              </>
            )}
          </span>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-body-dark">Vehicle type</label>
        <div className="flex flex-wrap gap-2">
          {vehicleTypes.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => update("vehicleType", v.id)}
              className={`rounded-full border-[1.5px] px-4 py-2 text-[13px] font-semibold transition-colors hover:border-gold ${
                form.vehicleType === v.id
                  ? "border-gold bg-gold text-ink"
                  : "border-ink/15 bg-transparent text-ink"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="mobile">
            Mobile number
          </label>
          <input
            id="mobile"
            type="tel"
            value={form.mobile}
            onChange={(e) => update("mobile", e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="vehicleModel">
          Car make & model <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="vehicleModel"
          type="text"
          value={form.vehicleModel}
          onChange={(e) => update("vehicleModel", e.target.value)}
          placeholder="e.g. Hyundai Creta"
          className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="society">
            Society / apartment
          </label>
          <input
            id="society"
            type="text"
            value={form.society}
            onChange={(e) => update("society", e.target.value)}
            placeholder="e.g. Sobha Dream Acres"
            className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="flatNumber">
            Tower / flat number
          </label>
          <input
            id="flatNumber"
            type="text"
            value={form.flatNumber}
            onChange={(e) => update("flatNumber", e.target.value)}
            placeholder="e.g. Tower B4, Flat 1203"
            className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="date">
          Date
        </label>
        <input
          id="date"
          type="date"
          value={form.date}
          min={todayDateValue()}
          max={maxDateValue()}
          onChange={(e) => update("date", e.target.value)}
          className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-body-dark">Time slot</label>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => update("slot", slot)}
              className={`rounded-lg border-[1.5px] px-2 py-2 text-xs font-semibold transition-colors hover:border-gold ${
                form.slot === slot
                  ? "border-gold bg-gold text-ink"
                  : "border-ink/15 bg-transparent text-ink"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="text-sm font-medium text-red-600">{error}</div>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-ink disabled:opacity-60"
      >
        {status === "submitting" ? "Sending request…" : "Confirm request"}
      </button>
    </form>
  );
}
