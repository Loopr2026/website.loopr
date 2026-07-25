import { MinimalHeader } from "@/components/landing/MinimalHeader";
import { Footer } from "@/components/landing/Footer";

const sections = [
  {
    title: "Information We Collect",
    body: "When you express interest or use Loopr, we may collect information such as your name, mobile number, email, and society or area of residence.",
  },
  {
    title: "How We Use Your Information",
    body: "We use this information to get in touch about Loopr's launch in your area, schedule services, and improve our offering.",
  },
  {
    title: "Data Sharing",
    body: "We do not sell your personal information. We may share it with service providers who help us operate Loopr, under appropriate confidentiality terms.",
  },
  {
    title: "Your Choices",
    body: "You can ask us to update or delete your information at any time by contacting us.",
  },
  {
    title: "Contact Us",
    body: "Questions about this policy? Write to us at help@getloopr.in.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MinimalHeader />

      <div className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
        <span className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          Legal
        </span>
        <h1 className="mt-2.5 font-serif text-[32px] leading-tight">
          Privacy Policy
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
