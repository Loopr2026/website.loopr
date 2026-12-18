"use client";

import { useState } from "react";

const initialFaqs = [
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes — pause or cancel from the app any time, no lock-in period and no cancellation fee.",
    open: true,
  },
  {
    q: "Which societies do you serve?",
    a: "We're currently operating in Noida and launching soon in Bengaluru and Gurugram, with new societies onboarding every month. Express your interest and we'll confirm whether yours is covered.",
    open: false,
  },
  {
    q: "Are your specialists background-checked?",
    a: "Yes — every Loopr specialist passes ID verification and a police background check before their first wash.",
    open: false,
  },
  {
    q: "What if I'm not happy with a wash?",
    a: "Flag it in the app within 24 hours and we'll send someone back to fix it, free of charge.",
    open: false,
  },
  {
    q: "Do I need to be home during the wash?",
    a: "Not at all — our specialists work independently within your society and send a photo report the moment your car is done.",
    open: false,
  },
  {
    q: "What's the difference between on-demand and subscription plans?",
    a: "On-demand (Insta Exterior/Pro) is pay-per-service for one-off needs. Subscriptions are monthly plans with 2 or 4 interior deep cleans plus a free daily exterior clean.",
    open: false,
  },
  {
    q: "Can I switch plans or change my vehicle type later?",
    a: "Yes — upgrade, downgrade or switch vehicle types anytime from the app. Changes apply from your next cycle.",
    open: false,
  },
  {
    q: "Do specialists bring their own water and equipment?",
    a: "Yes — every visit comes with its own pH-neutral foam, microfibre towels and battery-powered gear, so there's no dependency on your society's water or power supply.",
    open: false,
  },
];

export function Faq() {
  const [faqs, setFaqs] = useState(initialFaqs);

  const toggle = (idx: number) => {
    setFaqs((prev) =>
      prev.map((f, i) => (i === idx ? { ...f, open: !f.open } : f))
    );
  };

  return (
    <div id="faq" className="mx-auto max-w-[900px] scroll-mt-20 px-6 py-14 md:px-16 md:py-20">
      <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
        FAQ
      </span>
      <h2 className="mt-2.5 font-serif text-[26px] md:text-[32px]">
        Questions, answered.
      </h2>
      <div className="mt-6 flex flex-col gap-3">
        {faqs.map((item, idx) => (
          <div
            key={item.q}
            onClick={() => toggle(idx)}
            className="cursor-pointer rounded-[20px] bg-sand px-6 py-5"
          >
            <div className="flex items-center justify-between text-base font-bold">
              {item.q}
              <span className="text-xl text-kicker-brown">
                {item.open ? "−" : "+"}
              </span>
            </div>
            {item.open && (
              <div className="mt-3 text-sm text-body">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
