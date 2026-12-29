import dayjs from "dayjs";
import { IDashboardOverview } from "@/types";
import { SAMPLE_BOOKINGS } from "./experienceBookings";
import { SAMPLE_REQUESTS } from "./requests";

// SAMPLE DATA: worked out from the sample requests and bookings, so the figures match the other pages.
const today = dayjs().startOf("day");
const active = SAMPLE_BOOKINGS.filter((b) => b.status !== "cancelled" && b.status !== "declined");
const awaiting = SAMPLE_BOOKINGS.filter((b) => b.status === "requested");
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

const weeksBack = Array.from({ length: 8 }, (_, i) => today.subtract((7 - i) * 7 + 6, "day"));
const weeksAhead = Array.from({ length: 6 }, (_, i) => today.add(i * 7, "day"));
const inWeek = (date: string, start: dayjs.Dayjs) => {
  const days = dayjs(date).startOf("day").diff(start, "day");
  return days >= 0 && days < 7;
};

const interest = new Map<string, number>();
SAMPLE_REQUESTS.forEach((r) => interest.set(r.hotel ?? r.experience, (interest.get(r.hotel ?? r.experience) ?? 0) + 1));

export const SAMPLE_OVERVIEW: IDashboardOverview = {
  stats: {
    newRequests: SAMPLE_REQUESTS.filter((r) => r.status === "new").length,
    callbacksWaiting: SAMPLE_REQUESTS.filter((r) => r.wantsCallback && r.status === "new").length,
    awaitingPayment: awaiting.length,
    awaitingPaymentTotal: sum(awaiting.map((b) => b.total)),
    guestsArriving: sum(
      active.filter((b) => dayjs(b.start).diff(today, "day") <= 14).map((b) => b.adults + b.kids + b.babies + b.infants)
    ),
  },
  requestsPerWeek: weeksBack.map((start) => ({
    week: start.format("MMM D"),
    requests: SAMPLE_REQUESTS.filter((r) => inWeek(r.createdAt, start)).length,
  })),
  valuePerWeek: weeksAhead.map((start) => {
    const total = (pkg: string) => sum(active.filter((b) => b.pkg === pkg && inWeek(b.start, start)).map((b) => b.total));
    return { week: start.format("MMM D"), gkde: total("gkde"), shabbat: total("shabbat") };
  }),
  interest: [...interest].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count).slice(0, 6),
  recentRequests: SAMPLE_REQUESTS.slice(0, 5),
  upcomingBookings: [...active].sort((a, b) => a.start.localeCompare(b.start)).slice(0, 5),
};
