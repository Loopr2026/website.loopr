import { MinimalHeader } from "@/components/landing/MinimalHeader";
import { Footer } from "@/components/landing/Footer";

const sections = [
  {
    title: "Acceptance of Terms",
    body: "By using the Loopr website or app, you agree to these terms. If you don't agree, please don't use our services.",
  },
  {
    title: "Using Loopr",
    body: "Loopr connects you with independent car care specialists for on-demand washes and subscription plans within participating gated societies.",
  },
  {
    title: "Payments & Subscriptions",
    body: "Subscription plans renew on a monthly cycle unless cancelled. On-demand services are billed per booking.",
  },
  {
    title: "Limitation of Liability",
    body: "Loopr is provided on an \"as is\" basis. We work with vetted specialists but are not liable for indirect or incidental damages arising from use of our services.",
  },
  {
    title: "Changes to These Terms",
    body: "We may update these terms from time to time. Continued use of Loopr after changes means you accept the updated terms.",
  },
  {
    title: "Contact Us",
    body: "Questions about these terms? Write to us at help@getloopr.in.",
  },
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MinimalHeader />

      <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
        <span className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          Legal
        </span>
        <h1 className="mt-2.5 font-serif text-[32px] leading-tight">
          Terms of Service
        </h1>
        <div className="mt-8 flex flex-col gap-6">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-serif text-xl">{s.title}</h2>
              <p className="mt-1.5 text-body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
