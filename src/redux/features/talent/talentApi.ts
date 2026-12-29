import { IListResponse, ITalent } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetTalentArgs {
  page?: number;
  limit?: number;
  searchParams?: string;
  hotelId?: string;
  category?: string;
}

const talentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTalent: builder.query<IListResponse<ITalent>, GetTalentArgs>({
      query: (params) => ({ url: "/admin/talent", method: "GET", params }),
      providesTags: [tagTypes.talent],
    }),
    createTalent: builder.mutation({
      query: (req) => ({ url: "/admin/talent", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.talent, tagTypes.dashboard],
    }),
    updateTalent: builder.mutation({
      query: (req) => ({ url: `/admin/talent/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.talent, tagTypes.dashboard],
    }),
    deleteTalent: builder.mutation({
      query: (req) => ({ url: `/admin/talent/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: [tagTypes.talent, tagTypes.dashboard],
    }),
    updateTalentVisibility: builder.mutation({
      query: (req) => ({ url: `/admin/talent/${req.params.id}/visibility`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.talent, tagTypes.dashboard],
    }),
  }),
});

export const { useGetTalentQuery, useCreateTalentMutation, useUpdateTalentMutation, useDeleteTalentMutation, useUpdateTalentVisibilityMutation } = talentApi;

export default talentApi;
