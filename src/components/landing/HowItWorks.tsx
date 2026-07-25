import {
  PinIcon,
  CalendarIcon,
  ShieldIcon,
  SparkleIcon,
  ArrowConnectorIcon,
} from "@/components/icons/StepIcons";

const steps = [
  {
    number: "01",
    Icon: PinIcon,
    title: "Pick your society",
    description: "We're onboarding gated communities across the city.",
  },
  {
    number: "02",
    Icon: CalendarIcon,
    title: "Schedule or subscribe",
    description: "One-off wash, or a weekly plan.",
  },
  {
    number: "03",
    Icon: ShieldIcon,
    title: "Trained & Verified professional arrive",
    description: "Background-checked, insured work.",
  },
  {
    number: "04",
    Icon: SparkleIcon,
    title: "Wake up to spotless",
    description: "Photos, tracker, one-tap rating.",
  },
];

function StepCard({ step }: { step: (typeof steps)[number] }) {
  const { Icon } = step;
  return (
    <div className="group relative flex-1 rounded-3xl border border-ink/8 bg-white px-5 py-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(20,22,26,.08)]">
      <span className="absolute right-5 top-5 font-serif text-lg text-muted">
        {step.number}
      </span>
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-7 w-7" />
      </div>
      <div className="mt-5 text-[15px] font-bold text-ink">{step.title}</div>
      <div className="mt-1.5 text-[13px] font-medium text-body">{step.description}</div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <div id="how" className="mx-auto max-w-[1360px] scroll-mt-20 px-6 py-14 md:px-16 md:py-20">
      <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
        The Loopr Experience
      </span>
      <h2 className="mt-2.5 font-serif text-[26px] md:text-[32px]">
        Four steps between you and a car that never looks tired.
      </h2>

      {/* Mobile: 2x2 grid, no connectors */}
      <div className="mt-9 grid grid-cols-2 gap-5 md:hidden">
        {steps.map((step) => (
          <StepCard key={step.title} step={step} />
        ))}
      </div>

      {/* Desktop: single row with flow connectors */}
      <div className="mt-9 hidden items-center gap-3 md:flex">
        {steps.map((step, i) => (
          <div key={step.title} className="flex flex-1 items-center gap-3">
            <StepCard step={step} />
            {i < steps.length - 1 && (
              <ArrowConnectorIcon className="h-5 w-5 shrink-0 text-gold" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
