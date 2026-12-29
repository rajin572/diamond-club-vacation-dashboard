import dayjs from "dayjs";
import { ExperiencePackage, IExperiencePricing, IExperienceQuote, IGuestCounts, IRate } from "@/types";

const round = (amount: number) => Math.round(amount * 100) / 100;

/** The same price rules as the website's casaNizucBookingRules.ts. Change both together until the API owns them. */
export const experienceQuote = (
  pkg: ExperiencePackage,
  start: string,
  end: string,
  bookedOn: string,
  guests: IGuestCounts,
  pricing: IExperiencePricing
): IExperienceQuote => {
  const rate = pricing.rates[pkg];
  const units = pkg === "shabbat" ? 1 : Math.max(0, dayjs(end).diff(dayjs(start), "day"));
  const sum = (pick: (rate: IRate) => number) =>
    (guests.adults * pick(rate.adults) + guests.kids * pick(rate.kids) + guests.babies * pick(rate.babies)) * units;
  const base = sum((r) => r.price);
  const discount = pricing.offer.isActive ? round(sum((r) => r.was) - base) : 0;
  // The end date is exclusive: a Friday counts only among the dining days themselves.
  const includesFriday =
    pkg === "gkde" && Array.from({ length: units }, (_, i) => dayjs(start).add(i, "day").day()).includes(5);
  const fridayFee = includesFriday
    ? guests.adults * pricing.fridayFee.adults + guests.kids * pricing.fridayFee.kids
    : 0;
  const notice = dayjs(start).diff(dayjs(bookedOn), "day");
  const lateFee =
    notice >= 0 && notice <= pricing.lateDays ? round((base + fridayFee) * (pricing.lateRatePercent / 100)) : 0;
  return { units, base, discount, fridayFee, lateFee, total: round(base + fridayFee + lateFee) };
};
