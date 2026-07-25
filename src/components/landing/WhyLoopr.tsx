import {
  FoamIcon,
  MicrofibreIcon,
  BatteryVacuumIcon,
  GaugeIcon,
  TyreIcon,
  DashFoamIcon,
  JetSprayIcon,
} from "@/components/icons/WhyLooprIcons";

const items = [
  {
    Icon: FoamIcon,
    title: "pH-neutral shampoo",
    description: "Safe on paint, ceramic coats and rubber trims.",
  },
  {
    Icon: MicrofibreIcon,
    title: "Top-notch microfibre",
    description: "Scratch-free towels for every wipe-down.",
  },
  {
    Icon: BatteryVacuumIcon,
    title: "Battery-powered vacuum",
    description: "No cords, no generators — clean anywhere.",
  },
  {
    Icon: GaugeIcon,
    title: "Tyre inflator on-hand",
    description: "Every visit checks and tops up tyre pressure.",
  },
  {
    Icon: TyreIcon,
    title: "Tyre clean & polish",
    description: "Deep-black finish that resists dust film.",
  },
  {
    Icon: DashFoamIcon,
    title: "Dash foam treatment",
    description: "Cleans and UV-protects plastics & vinyl.",
  },
  {
    Icon: JetSprayIcon,
    title: "Jet spray rinse",
    description: "High-pressure rinse lifts grit before contact.",
  },
];

export function WhyLoopr() {
  return (
    <div className="mx-auto max-w-[1360px] px-6 py-14 md:px-16 md:py-20">
      <span className="text-[14px] font-bold uppercase tracking-wide text-kicker-brown">
        Why Loopr
      </span>
      <h2 className="mt-2.5 font-serif text-[26px] md:text-[32px]">
        Not your average bucket-and-rag wash.
      </h2>
      <p className="mt-3 max-w-xl text-body">
        Every Loopr visit runs on the same kit, every time — no shortcuts, no
        borrowed equipment.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="rounded-[20px] bg-sand p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-ink text-gold">
              <item.Icon className="h-5 w-5" />
            </div>
            <div className="mt-3.5 text-[15px] font-bold">{item.title}</div>
            <div className="mt-1.5 text-[13px] font-medium text-body">{item.description}</div>
          </div>
        ))}
        <div className="flex flex-col justify-center rounded-[20px] bg-ink p-6 text-white">
          <div className="font-serif text-base text-gold">+ more</div>
          <div className="mt-1.5 text-[13px] text-muted-lighter">
            See the full checklist in the app before every booking.
          </div>
        </div>
      </div>
    </div>
  );
}
