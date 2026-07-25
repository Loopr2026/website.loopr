"use client";

import { useState } from "react";
import Image from "next/image";
import { onDemandPlans, vehicleTypes } from "@/lib/pricingData";

const planImages: Record<string, string> = {
  "insta-basic": "/insta-basic.jpg",
  "insta-pro": "/insta-pro.jpg",
};

export function Services() {
  const [activeId, setActiveId] = useState("insta-pro");
  const plan = onDemandPlans.find((p) => p.id === activeId)!;

  return (
    <div id="services" className="scroll-mt-20 bg-sand">
      <div className="mx-auto max-w-[1360px] px-6 py-14 md:px-16 md:py-20">
        <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
          A service for every need
        </span>
        <div className="mt-2.5 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-serif text-[26px] md:text-[32px]">
            Two ways to keep it spotless, on demand.
          </h2>
          <div className="flex flex-wrap gap-2">
            {onDemandPlans.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className={`rounded-full border-[1.5px] px-5 py-2.5 text-[13px] font-semibold transition-colors hover:border-gold ${
                  activeId === p.id
                    ? "border-gold bg-gold text-ink"
                    : "border-ink/15 bg-transparent text-ink"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[20px] bg-white">
            <Image
              src={planImages[plan.id]}
              alt={`${plan.name} in action`}
              width={2752}
              height={1536}
              className="h-full min-h-[260px] w-full object-cover"
            />
          </div>
          <div className="flex min-h-[480px] flex-col justify-center rounded-[20px] bg-white p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-gold font-bold text-ink">
                {plan.name === "Insta Basic" ? "B" : "P"}
              </div>
              <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
                {plan.tagline}
              </span>
            </div>
            <h3 className="mt-4 font-serif text-2xl">{plan.name}</h3>
            <p className="mt-2.5 text-body">{plan.description}</p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-[#33301F]">
              {plan.features.map((f) => (
                <div key={f}>✓ {f}</div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {vehicleTypes.map((v) => {
                const price = plan.prices[v.id];
                if (price === null) return <div key={v.id} />;
                return (
                  <div key={v.id} className="rounded-xl border border-ink/15 px-3 py-2.5 text-center text-xs text-ink">
                    <div className="font-semibold uppercase tracking-wide text-body">
                      {v.label}
                    </div>
                    <div className="mt-1 font-serif text-lg">₹{price}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
