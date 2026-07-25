export type VehicleType = "hatchback" | "suv" | "premium";

export const vehicleTypes: { id: VehicleType; label: string }[] = [
  { id: "hatchback", label: "Hatchback & Sedan" },
  { id: "suv", label: "SUV" },
  { id: "premium", label: "Premium Cars" },
];

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  description?: string;
  prices: Record<VehicleType, number | null>;
  features: string[];
  featured?: boolean;
};

export const onDemandPlans: Plan[] = [
  {
    id: "insta-basic",
    name: "Insta Basic",
    tagline: "Quick exterior refresh",
    description:
      "pH-neutral shampoo wash and rinse that lifts dirt and grit without touching your paint — done in 20 minutes.",
    prices: { hatchback: 99, suv: 149, premium: null },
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
    tagline: "Exterior + interior essentials",
    description:
      "Everything in Insta Basic, plus a full interior vacuum and dashboard treatment for a showroom-fresh cabin.",
    prices: { hatchback: 349, suv: 499, premium: 999 },
    features: [
      "Everything in Insta Basic",
      "Interior vacuum & wipe-down",
      "Dash foam treatment",
      "Tyre pressure check and air fill",
      "Photo report before and after service",
    ],
  },
];

export const subscriptionPlans: Plan[] = [
  {
    id: "daily-pro",
    name: "Daily Pro",
    tagline: "24 Insta Basic + 2 Insta Pro / month",
    prices: { hatchback: 749, suv: 949, premium: null },
    featured: true,
    features: [
      "24 Insta Basic washes / month",
      "2 Insta Pro visits / month",
      "Priority daily slots",
      "Photo report after every wash",
    ],
  },
  {
    id: "smart-clean",
    name: "Smart Clean",
    tagline: "12 Insta Basic + 2 Insta Pro / month",
    prices: { hatchback: 549, suv: 749, premium: null },
    features: [
      "12 Insta Basic washes / month",
      "2 Insta Pro visits / month",
      "Skip-a-week flexibility",
      "Photo report after every wash",
    ],
  },
  {
    id: "weekly-shine",
    name: "Weekly Shine",
    tagline: "4 Insta Basic + 1 Insta Pro / month",
    prices: { hatchback: 449, suv: 599, premium: null },
    features: [
      "4 Insta Basic washes / month",
      "1 Insta Pro visit / month",
      "Ideal for once-a-week cars",
      "Skip-a-week flexibility",
    ],
  },
  {
    id: "concierge",
    name: "Concierge",
    tagline: "Enthusiast-grade, dedicated specialist",
    prices: { hatchback: null, suv: null, premium: 2499 },
    features: [
      "Unlimited Insta Basic washes",
      "Quarterly machine polish",
      "Dedicated Loopr specialist",
      "24/7 concierge over WhatsApp",
    ],
  },
];
