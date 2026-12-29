import { IExperienceBooking } from "./experienceBooking.type";
import { IGuestRequest } from "./request.type";

export interface IDashboardStats {
  newRequests: number;
  callbacksWaiting: number;
  awaitingPayment: number;
  awaitingPaymentTotal: number;
  guestsArriving: number;
}

export interface IRequestsPerWeek {
  week: string;
  requests: number;
}

export interface IExperienceValuePerWeek {
  week: string;
  gkde: number;
  shabbat: number;
}

export interface IInterestCount {
  label: string;
  count: number;
}

export interface IDashboardOverview {
  stats: IDashboardStats;
  requestsPerWeek: IRequestsPerWeek[];
  valuePerWeek: IExperienceValuePerWeek[];
  interest: IInterestCount[];
  recentRequests: IGuestRequest[];
  upcomingBookings: IExperienceBooking[];
}
