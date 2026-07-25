import { MinimalHeader } from "@/components/landing/MinimalHeader";
import { Footer } from "@/components/landing/Footer";

export default function CareersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MinimalHeader />

      <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
        <span className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          Careers
        </span>
        <h1 className="mt-2.5 font-serif text-[32px] leading-tight">
          Help us build the future of car care.
        </h1>
        <p className="mt-4 text-body">
          We&rsquo;re a small, early-stage team building Loopr from the ground
          up. We&rsquo;re not actively hiring yet, but if you&rsquo;re excited
          about what we&rsquo;re building, we&rsquo;d love to hear from you.
        </p>
        <p className="mt-4 text-body">
          No open roles right now — check back soon, or write to us directly
          at{" "}
          <a href="mailto:help@getloopr.in" className="font-semibold text-kicker-brown hover:text-gold">
            help@getloopr.in
          </a>
          .
        </p>
      </div>

      <Footer />
    </div>
  );
}
