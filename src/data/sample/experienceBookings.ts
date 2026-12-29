import dayjs from "dayjs";
import { ExperienceBookingStatus, ExperiencePackage, IExperienceBooking } from "@/types";
import { SITE_PRICING } from "@/data/site/pricing";
import { experienceQuote } from "@/utils/experienceQuote";

// SAMPLE DATA: invented guests on example.com, for the design review only. Totals come from the website's real price rules.
const iso = (date: dayjs.Dayjs) => date.format("YYYY-MM-DD");
const today = dayjs().startOf("day");
const friday = (weeksAhead: number) => today.add(((5 - today.day() + 7) % 7) + weeksAhead * 7, "day");

const build = (
  code: string,
  pkg: ExperiencePackage,
  status: ExperienceBookingStatus,
  start: dayjs.Dayjs,
  nights: number,
  bookedDaysAgo: number,
  guests: [adults: number, kids: number, babies: number, infants: number],
  name: string,
  phone: string,
  hotelConfirmation = "",
  cardLast4?: string
): IExperienceBooking => {
  const counts = { adults: guests[0], kids: guests[1], babies: guests[2], infants: guests[3] };
  const end = start.add(pkg === "shabbat" ? 2 : nights, "day");
  const bookedOn = iso(today.subtract(bookedDaysAgo, "day"));
  return {
    _id: code,
    reference: `CN-${code}`,
    pkg,
    status,
    start: iso(start),
    end: iso(end),
    bookedOn,
    ...counts,
    ...experienceQuote(pkg, iso(start), iso(end), bookedOn, counts, SITE_PRICING),
    name,
    email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
    phone,
    hotelConfirmation,
    cardLast4,
  };
};

export const SAMPLE_BOOKINGS: IExperienceBooking[] = [
  build("SAMPLE01", "gkde", "requested", today.add(2, "day"), 6, 0, [2, 3, 1, 0], "Shira Sample", "+1 555-0131", "HTL-000101"),
  build("SAMPLE02", "shabbat", "requested", friday(1), 2, 1, [4, 2, 0, 0], "Eli Example", "+1 555-0132"),
  build("SAMPLE03", "gkde", "review", friday(1).subtract(2, "day"), 5, 2, [2, 0, 0, 1], "Dina Demo", "", "HTL-000103"),
  build("SAMPLE04", "shabbat", "paid", friday(0), 2, 6, [2, 2, 1, 0], "Noah Placeholder", "+1 555-0134", "HTL-000104", "1111"),
  build("SAMPLE05", "gkde", "paid", friday(1), 7, 7, [6, 4, 0, 0], "Ariel Test", "+1 555-0135", "HTL-000105", "4242"),
  build("SAMPLE06", "gkde", "declined", friday(2), 4, 3, [2, 1, 0, 0], "Maya Sample", "+1 555-0136"),
  build("SAMPLE07", "shabbat", "paid", friday(2), 2, 9, [8, 5, 2, 1], "Gabriel Example", "+1 555-0137", "", "0005"),
  build("SAMPLE08", "gkde", "requested", friday(3).add(2, "day"), 5, 4, [3, 0, 0, 0], "Talia Demo", "+44 20 7946 0138"),
  build("SAMPLE09", "shabbat", "requested", friday(3), 2, 5, [2, 0, 0, 0], "Simon Placeholder", "+1 555-0139"),
  build("SAMPLE10", "gkde", "paid", friday(4), 8, 11, [4, 6, 1, 0], "Rivka Test", "+1 555-0140", "HTL-000110", "1881"),
  build("SAMPLE11", "shabbat", "cancelled", friday(4), 2, 10, [5, 0, 0, 0], "Oren Sample", "+1 555-0141"),
  build("SAMPLE12", "gkde", "requested", friday(5), 3, 8, [2, 2, 0, 0], "Ilana Example", "+1 555-0142", "HTL-000112"),
];
