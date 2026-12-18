import { onDemandPlans, subscriptionPlans, type Plan, type VehicleType } from "./pricingData";

export const allPlans: Plan[] = [...onDemandPlans, ...subscriptionPlans];

export function findPlan(planId: string | undefined | null): Plan | undefined {
  return allPlans.find((p) => p.id === planId);
}

export function generateTimeSlots(intervalMinutes: number = 30): string[] {
  const slots: string[] = [];
  for (let minutes = 7 * 60; minutes <= 20 * 60; minutes += intervalMinutes) {
    const h24 = Math.floor(minutes / 60);
    const m = minutes % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    slots.push(`${h12}:${m.toString().padStart(2, "0")} ${period}`);
  }
  return slots;
}

function toDateValue(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function todayDateValue(): string {
  return toDateValue(new Date());
}

export function maxDateValue(daysAhead = 30): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return toDateValue(d);
}

export type BookingPayload = {
  planId: string;
  planName: string;
  vehicleType: VehicleType;
  price: number | null;
  name: string;
  mobile: string;
  vehicleModel: string;
  society: string;
  flatNumber: string;
  date: string;
  slot: string;
};
