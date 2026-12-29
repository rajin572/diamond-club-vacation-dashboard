import { ExperiencePackage } from "./experienceBooking.type";

export type PricedGuest = "adults" | "kids" | "babies";

export interface IRate {
  /** What the guest pays. */
  price: number;
  /** The list price, struck through while the offer is on. */
  was: number;
}

export interface IExperiencePricing {
  rates: Record<ExperiencePackage, Record<PricedGuest, IRate>>;
  fridayFee: { adults: number; kids: number };
  lateDays: number;
  lateRatePercent: number;
  offer: { isActive: boolean; label: string; percent: number; validThrough: string };
}
