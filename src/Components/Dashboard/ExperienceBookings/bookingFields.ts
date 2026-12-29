import dayjs from "dayjs";
import { ContentValues, ExperiencePackage, IFormField } from "@/types";

export const bookingFields: IFormField[] = [
  {
    name: "pkg",
    label: "Package",
    type: "select",
    required: true,
    options: [
      { value: "gkde", label: "GKDE: kosher dining by the day" },
      { value: "shabbat", label: "Shabbat: Friday to Sunday" },
    ],
  },
  { name: "start", label: "First dining day, or the Friday", type: "date", required: true, half: true },
  { name: "days", label: "Dining days", type: "number", half: true, description: "GKDE only." },
  { name: "adults", label: "Adults (13+)", type: "number", required: true, half: true },
  { name: "kids", label: "Children (4 to 12)", type: "number", required: true, half: true },
  { name: "babies", label: "Young children (1 to 3)", type: "number", required: true, half: true },
  { name: "infants", label: "Infants (under 1)", type: "number", required: true, half: true },
  { name: "name", label: "Guest name", required: true },
  { name: "email", label: "Email", type: "email", required: true, half: true },
  { name: "phone", label: "Phone", half: true },
  { name: "hotelConfirmation", label: "Hotel confirmation number" },
];

export const emptyBooking: ContentValues = { pkg: "gkde", days: "4", adults: "2", kids: "0", babies: "0", infants: "0" };

export const validateBooking = (values: ContentValues) => {
  const start = dayjs(String(values.start));
  if (start.isValid() && start.isBefore(dayjs(), "day")) return { field: "start", message: "This day has passed" };
  if (values.pkg === "shabbat" && start.isValid() && start.day() !== 5) return { field: "start", message: "A Shabbat package starts on a Friday" };
  if (values.pkg === "gkde" && Number(values.days) < 1) return { field: "days", message: "At least 1 day" };
  if (Number(values.adults) < 1) return { field: "adults", message: "At least 1 adult" };
  return null;
};

export const fromBookingValues = (values: ContentValues) => {
  const pkg = values.pkg as ExperiencePackage;
  const start = String(values.start);
  return {
    pkg,
    start,
    end: dayjs(start).add(pkg === "shabbat" ? 2 : Number(values.days), "day").format("YYYY-MM-DD"),
    adults: Number(values.adults),
    kids: Number(values.kids),
    babies: Number(values.babies),
    infants: Number(values.infants),
    name: String(values.name),
    email: String(values.email).toLowerCase(),
    phone: String(values.phone),
    hotelConfirmation: String(values.hotelConfirmation),
  };
};
