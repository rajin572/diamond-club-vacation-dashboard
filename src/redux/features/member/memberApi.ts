import { IMember, IListResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetMembersArgs {
  page?: number;
  limit?: number;
  searchParams?: string;
  status?: string;
}

const memberApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMembers: builder.query<IListResponse<IMember>, GetMembersArgs>({
      query: (params) => ({ url: "/admin/members", method: "GET", params }),
      providesTags: [tagTypes.member],
    }),
    updateMember: builder.mutation({
      query: (req) => ({ url: `/admin/members/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.member],
    }),
    sendMemberPasswordLink: builder.mutation({
      query: (req) => ({ url: `/admin/members/${req.params.id}/password-link`, method: "POST" }),
    }),
  }),
});

export const { useGetMembersQuery, useUpdateMemberMutation, useSendMemberPasswordLinkMutation } = memberApi;

export default memberApi;
