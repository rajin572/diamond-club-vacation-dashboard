import { IExperiencePricing, IItemResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const pricingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getExperiencePricing: builder.query<IItemResponse<IExperiencePricing>, void>({
      query: () => ({ url: "/admin/experience-pricing", method: "GET" }),
      providesTags: [tagTypes.pricing],
    }),
    updateExperiencePricing: builder.mutation({
      query: (req) => ({ url: "/admin/experience-pricing", method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.pricing],
    }),
  }),
});

export const { useGetExperiencePricingQuery, useUpdateExperiencePricingMutation } = pricingApi;

export default pricingApi;
