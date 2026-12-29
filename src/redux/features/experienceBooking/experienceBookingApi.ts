import { IExperienceBooking, IListResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetExperienceBookingsArgs {
  page?: number;
  limit?: number;
  searchParams?: string;
  pkg?: string;
  status?: string;
}

const experienceBookingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getExperienceBookings: builder.query<IListResponse<IExperienceBooking>, GetExperienceBookingsArgs>({
      query: (params) => ({ url: "/admin/experience-bookings", method: "GET", params }),
      providesTags: [tagTypes.experienceBooking],
    }),
    createExperienceBooking: builder.mutation({
      query: (req) => ({ url: "/admin/experience-bookings", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.experienceBooking, tagTypes.dashboard],
    }),
    updateExperienceBookingStatus: builder.mutation({
      query: (req) => ({ url: `/admin/experience-bookings/${req.params.id}/status`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.experienceBooking, tagTypes.dashboard],
    }),
  }),
});

export const {
  useGetExperienceBookingsQuery,
  useCreateExperienceBookingMutation,
  useUpdateExperienceBookingStatusMutation,
} = experienceBookingApi;

export default experienceBookingApi;
