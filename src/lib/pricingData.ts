export type VehicleType = "5-seater" | "7-seater";

export const vehicleTypes: { id: VehicleType; label: string }[] = [
  { id: "5-seater", label: "5 Seater" },
  { id: "7-seater", label: "7 Seater" },
];

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  description?: string;
  prices: Record<VehicleType, number | null>;
  /** Original price to show struck through next to the current price. */
  strikePrices?: Partial<Record<VehicleType, number>>;
  features: string[];
  featured?: boolean;
};

export const onDemandPlans: Plan[] = [
  {
    id: "insta-exterior",
    name: "Insta Exterior",
    tagline: "Quick exterior refresh",
    description:
      "pH-neutral shampoo wash and rinse that lifts dirt and grit without touching your paint — done in 20 minutes.",
    prices: { "5-seater": 199, "7-seater": 199 },
    features: [
      "pH-neutral shampoo wash",
      "Jet spray rinse",
      "Tyre clean & dressing",
      "Book anytime, pay per wash",
      "Photo report before and after service",
    ],
  },
  {
    id: "insta-pro",
    name: "Insta Pro",
    tagline: "Complete inside-and-out care",
    description:
      "A full refresh in one visit: shampoo wash outside, a machine-assisted deep clean inside, and the finishing touches.",
    prices: { "5-seater": 499, "7-seater": 699 },
    strikePrices: { "7-seater": 799 },
    features: [
      "Exterior wash with shampoo",
      "Interior deep clean with machines",
      "Body polish",
      "Tyre polish",
      "Tyre inflator",
      "Car perfume",
      "Photo report before and after service",
    ],
  },
];

export const subscriptionPlans: Plan[] = [
  {
    id: "sub-2-deep-cleans",
    name: "2 Deep Cleans",
    tagline: "Monthly subscription",
    prices: { "5-seater": 999, "7-seater": 1199 },
    features: [
      "2 interior deep cleans a month",
      "Free daily exterior clean",
    ],
  },
  {
    id: "sub-4-deep-cleans",
    name: "4 Deep Cleans",
    tagline: "Monthly subscription",
    prices: { "5-seater": 1199, "7-seater": 1499 },
    features: [
      "4 interior deep cleans a month",
      "Free daily exterior clean",
    ],
  },
];
