import { IAdmin, IItemResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<IItemResponse<IAdmin>, void>({
      query: () => ({ url: "/admin/profile", method: "GET" }),
      providesTags: [tagTypes.profile],
    }),
    updateProfile: builder.mutation({
      query: (req) => ({ url: "/admin/profile", method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.profile],
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;

export default profileApi;
