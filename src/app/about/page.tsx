import { MinimalHeader } from "@/components/landing/MinimalHeader";
import { Footer } from "@/components/landing/Footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MinimalHeader />

      <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
        <span className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          About Loopr
        </span>
        <h1 className="mt-2.5 font-serif text-[32px] leading-tight">
          India&rsquo;s first hyperlocal car care marketplace.
        </h1>
        <p className="mt-4 text-body">
          Loopr started with a simple frustration: finding a reliable car wash
          inside a gated society shouldn&rsquo;t take a WhatsApp group and a
          prayer. We&rsquo;re building a way for residents to book trusted,
          background-checked specialists for on-demand washes and
          subscriptions — no more chasing down the same person every week.
        </p>
        <p className="mt-4 text-body">
          We&rsquo;re currently onboarding gated communities and building out
          our specialist network across the city.
        </p>
      </div>

      <Footer />
    </div>
  );
}
