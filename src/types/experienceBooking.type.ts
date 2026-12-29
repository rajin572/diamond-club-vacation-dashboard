export type ExperiencePackage = "gkde" | "shabbat";

/**
 * "requested" is today's flow (email only, the team arranges the payment). The others come with card payment:
 * "review" means the gateway gave no clear answer, so a person has to check before anyone pays again.
 */
export type ExperienceBookingStatus = "requested" | "processing" | "paid" | "declined" | "review" | "cancelled";

export interface IGuestCounts {
  adults: number;
  kids: number;
  babies: number;
  infants: number;
}

export interface IExperienceQuote {
  units: number;
  base: number;
  discount: number;
  fridayFee: number;
  lateFee: number;
  total: number;
}

export interface IExperienceBooking extends IGuestCounts, IExperienceQuote {
  _id: string;
  reference: string;
  pkg: ExperiencePackage;
  status: ExperienceBookingStatus;
  start: string;
  end: string;
  bookedOn: string;
  name: string;
  email: string;
  phone: string;
  hotelConfirmation: string;
  cardLast4?: string;
}
