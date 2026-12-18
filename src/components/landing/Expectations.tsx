import { HouseIcon, BuildingIcon, CarIcon } from "@/components/icons/RoleIcons";

const cards = [
  {
    quote:
      "No more babysitting a random washer at 6 AM. Book a wash, get photos when it's done, and your car is spotless before you've had your coffee.",
    tag: "Insta Exterior & Pro",
    role: "Resident",
    Icon: HouseIcon,
  },
  {
    quote:
      "One vetted vendor instead of eight different washers running through the basement — insured work, and a single point of contact for the whole community.",
    tag: "For Societies",
    role: "RWA",
    Icon: BuildingIcon,
  },
  {
    quote:
      "Machine polish and ceramic-safe products on every visit — the standard you'd expect from a detailing studio, delivered at your parking spot.",
    tag: "Subscription",
    role: "Subscriber",
    Icon: CarIcon,
  },
];

export function Expectations() {
  return (
    <div className="bg-white px-6 py-14 md:px-16 md:py-20">
      <div className="mx-auto max-w-[1360px]">
        <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
          What to expect
        </span>
        <h2 className="mt-2.5 font-serif text-[26px] leading-tight text-ink md:text-[32px]">
          The little things that make a big difference.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.tag}
              className="flex flex-col rounded-3xl border-t-4 border-gold bg-sand p-8 shadow-[0_1px_2px_rgba(20,22,26,.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(20,22,26,.1)]"
            >
              <span className="font-serif text-5xl leading-none text-gold">
                &ldquo;
              </span>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-body">
                {card.quote}
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                  <card.Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-ink">{card.role}</div>
                  <div className="text-[11px] font-bold uppercase tracking-wide text-kicker-brown">
                    {card.tag}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
