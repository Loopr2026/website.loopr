"use client";

import { useState } from "react";

type FormState = {
  name: string;
  mobile: string;
  email: string;
  location: string;
};

const initialState: FormState = { name: "", mobile: "", email: "", location: "" };

export function ExpressInterestForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.location.trim()) {
      setError("Name, mobile number, and location are required.");
      return;
    }
    if (!/^[0-9+\s-]{7,15}$/.test(form.mobile.trim())) {
      setError("Enter a valid mobile number.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[20px] bg-sand px-8 py-12 text-center">
        <div className="font-serif text-2xl text-ink">You&rsquo;re on the list.</div>
        <p className="mt-3 text-body">
          Thanks, {form.name.split(" ")[0]} — we&rsquo;ll reach out on {form.mobile} as soon
          as Loopr is live in your area.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="name">
          Full name
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={update("name")}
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
          onChange={update("mobile")}
          placeholder="+91 98765 43210"
          className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="email">
          Email <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-semibold text-body-dark" htmlFor="location">
          Society / area
        </label>
        <input
          id="location"
          type="text"
          value={form.location}
          onChange={update("location")}
          placeholder="e.g. Sobha Dream Acres, Bangalore"
          className="w-full rounded-xl border border-ink/15 px-4 py-3 text-sm outline-none focus:border-gold"
        />
      </div>

      {error && <div className="text-sm font-medium text-red-600">{error}</div>}

      <button
        type="submit"
        className="mt-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-ink"
      >
        Get Early Access
      </button>
    </form>
  );
}
