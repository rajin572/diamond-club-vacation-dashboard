import { IHotel, IListResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const hotelApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHotels: builder.query<IListResponse<IHotel>, void>({
      query: () => ({ url: "/admin/hotels", method: "GET" }),
      providesTags: [tagTypes.hotel],
    }),
    updateHotel: builder.mutation({
      query: (req) => ({ url: `/admin/hotels/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.hotel],
    }),
  }),
});

export const { useGetHotelsQuery, useUpdateHotelMutation } = hotelApi;

export default hotelApi;
