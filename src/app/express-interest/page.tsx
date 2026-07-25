import Image from "next/image";
import Link from "next/link";
import { ExpressInterestForm } from "@/components/ExpressInterestForm";
import { Footer } from "@/components/landing/Footer";

export default function ExpressInterestPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex items-center px-6 py-5 md:px-16">
        <Link href="/" className="flex items-center">
          <Image src="/logo-dark.png" alt="Loopr" width={582} height={268} className="h-9 w-auto" priority />
        </Link>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
        <span className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          Coming soon
        </span>
        <h1 className="mt-2.5 font-serif text-[32px] leading-tight">
          Be first to know when Loopr reaches your society.
        </h1>
        <p className="mt-3 text-body">
          We&rsquo;re onboarding gated societies before opening bookings. Leave your
          details and we&rsquo;ll reach out the moment Loopr is live near you.
        </p>

        <div className="mt-8">
          <ExpressInterestForm />
        </div>
      </div>

      <Footer />
    </div>
  );
}
