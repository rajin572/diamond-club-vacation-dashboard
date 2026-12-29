import { IGuestRequest, IListResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetRequestsArgs {
  page?: number;
  limit?: number;
  searchParams?: string;
  kind?: string;
  status?: string;
}

const requestApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRequests: builder.query<IListResponse<IGuestRequest>, GetRequestsArgs>({
      query: (params) => ({ url: "/admin/requests", method: "GET", params }),
      providesTags: [tagTypes.request],
    }),
    createRequest: builder.mutation({
      query: (req) => ({ url: "/admin/requests", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.request, tagTypes.dashboard],
    }),
    updateRequest: builder.mutation({
      query: (req) => ({ url: `/admin/requests/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.request, tagTypes.dashboard],
    }),
  }),
});

export const { useGetRequestsQuery, useCreateRequestMutation, useUpdateRequestMutation } = requestApi;

export default requestApi;
