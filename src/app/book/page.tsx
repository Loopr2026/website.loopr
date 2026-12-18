import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/landing/Footer";
import { MinimalHeader } from "@/components/landing/MinimalHeader";
import { findPlan } from "@/lib/booking";
import type { VehicleType } from "@/lib/pricingData";

const validVehicleTypes: VehicleType[] = ["5-seater", "7-seater"];

type Props = {
  searchParams: Promise<{ plan?: string; vehicleType?: string }>;
};

export default async function BookPage({ searchParams }: Props) {
  const params = await searchParams;
  const plan = findPlan(params.plan) ?? findPlan("insta-exterior")!;
  const vehicleType = validVehicleTypes.includes(params.vehicleType as VehicleType)
    ? (params.vehicleType as VehicleType)
    : (Object.keys(plan.prices) as VehicleType[]).find((v) => plan.prices[v] !== null) ?? "5-seater";

  return (
    <div className="flex min-h-screen flex-col">
      <MinimalHeader />

      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-6 py-12">
        <span className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
          Book a wash
        </span>
        <h1 className="mt-2.5 font-serif text-[28px] leading-tight">
          Let&rsquo;s get your car booked in.
        </h1>
        <p className="mt-3 text-body">
          Share a few details and we&rsquo;ll confirm your slot over a call or WhatsApp — no
          payment needed now.
        </p>

        <div className="mt-8">
          <BookingForm initialPlanId={plan.id} initialVehicleType={vehicleType} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
