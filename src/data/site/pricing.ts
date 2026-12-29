import { IExperiencePricing } from "@/types";

// The prices and rules of the website's Shabbat and GKDE pages on 2026-12-27.
export const SITE_PRICING: IExperiencePricing = {
  rates: {
    gkde: { adults: { price: 200, was: 230 }, kids: { price: 100, was: 115 }, babies: { price: 35, was: 40.25 } },
    shabbat: { adults: { price: 250, was: 287.5 }, kids: { price: 125, was: 143.75 }, babies: { price: 35, was: 40.25 } },
  },
  fridayFee: { adults: 50, kids: 25 },
  lateDays: 2,
  lateRatePercent: 15,
  offer: { isActive: true, label: "Soft Opening Special", percent: 15, validThrough: "2027-01-25" },
};
