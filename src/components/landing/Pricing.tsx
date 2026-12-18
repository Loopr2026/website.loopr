"use client";

import { useState } from "react";
import { vehicleTypes, subscriptionPlans, type Plan, type VehicleType } from "@/lib/pricingData";

function PlanCard({ plan, vehicle }: { plan: Plan; vehicle: VehicleType }) {
  const price = plan.prices[vehicle];
  if (price === null) return null;

  if (plan.featured) {
    return (
      <div
        className="relative w-full rounded-[24px] p-9 text-left text-ink shadow-[0_20px_40px_rgba(237,166,39,.35)] sm:w-[340px] md:-translate-y-2.5"
        style={{ background: "linear-gradient(160deg,#EDA627,#F6C463)" }}
      >
        <span className="absolute -top-3.5 left-7 rounded-full bg-ink px-3.5 py-1.5 text-[11px] font-bold text-gold">
          ★ Most loved
        </span>
        <span className="text-[12px] font-bold uppercase tracking-wide text-[#5A3E0A]">
          {plan.tagline}
        </span>
        <div className="mt-3 font-serif text-[28px]">{plan.name}</div>
        <div className="mt-3.5 font-serif text-5xl">
          ₹{price.toLocaleString("en-IN")}
          <span className="text-base font-normal text-[#5A3E0A]">/month</span>
        </div>
        <div className="mt-5 flex flex-col gap-2.5 text-[15px] text-[#3A2A08]">
          {plan.features.map((f) => (
            <div key={f}>✓ {f}</div>
          ))}
        </div>
        <a
          href="/express-interest"
          className="mt-6 block rounded-full bg-ink py-4 text-center text-sm font-bold text-gold"
        >
          Choose {plan.name}
        </a>
      </div>
    );
  }

  return (
    <div className="w-full rounded-[24px] border-[1.5px] border-ink/10 p-9 text-left sm:w-[340px]">
      <span className="text-[12px] font-bold uppercase tracking-wide text-kicker-brown">
        {plan.tagline}
      </span>
      <div className="mt-3 font-serif text-[28px]">{plan.name}</div>
      <div className="mt-3.5 font-serif text-5xl">
        ₹{price.toLocaleString("en-IN")}
        <span className="text-base font-normal text-muted">/month</span>
      </div>
      <div className="mt-5 flex flex-col gap-2.5 text-[15px] text-[#33301F]">
        {plan.features.map((f) => (
          <div key={f}>✓ {f}</div>
        ))}
      </div>
      <a
        href="/express-interest"
        className="mt-6 block rounded-full border-[1.5px] border-ink py-4 text-center text-sm font-bold text-ink"
      >
        Choose {plan.name}
      </a>
    </div>
  );
}

function centerFeatured(plans: Plan[]): Plan[] {
  const featuredIndex = plans.findIndex((p) => p.featured);
  if (featuredIndex === -1) return plans;
  const featured = plans[featuredIndex];
  const rest = plans.filter((_, i) => i !== featuredIndex);
  const mid = Math.ceil(rest.length / 2);
  return [...rest.slice(0, mid), featured, ...rest.slice(mid)];
}

export function Pricing() {
  const [vehicle, setVehicle] = useState<VehicleType>("5-seater");

  const visibleSubscriptions = centerFeatured(
    subscriptionPlans.filter((p) => p.prices[vehicle] !== null)
  );

  return (
    <div
      id="pricing"
      className="mx-auto max-w-[1360px] scroll-mt-20 px-6 py-14 text-center md:px-16 md:py-20"
    >
      <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
        Pricing
      </span>
      <h2 className="mx-auto mt-2.5 font-serif text-[26px] md:text-[32px]">
        Built around how often you wash, <em className="text-gold not-italic italic">not one-size-fits-all</em>.
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-body">
        All plans include verified professionals, insured work, and cancel-any-time
        flexibility. No hidden charges. Ever.
      </p>

      <div className="mt-7 inline-flex flex-wrap justify-center gap-1 rounded-full bg-sand p-1.5">
        {vehicleTypes.map((v) => (
          <button
            key={v.id}
            onClick={() => setVehicle(v.id)}
            className={`rounded-full px-5.5 py-2.5 text-[13px] font-bold transition-colors ${
              vehicle === v.id ? "bg-gold text-ink" : "bg-transparent text-body"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <span className="inline-block rounded-full bg-gold/15 px-4 py-2 text-[13px] font-bold text-kicker-brown">
          GST waiver offer for the first 500 subscribers
        </span>
      </div>

      {visibleSubscriptions.length > 0 && (
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {visibleSubscriptions.map((plan) => (
            <PlanCard key={plan.id} plan={plan} vehicle={vehicle} />
          ))}
        </div>
      )}

      <p className="mt-6 text-xs text-muted">Prices are exclusive of GST.</p>
    </div>
  );
}
