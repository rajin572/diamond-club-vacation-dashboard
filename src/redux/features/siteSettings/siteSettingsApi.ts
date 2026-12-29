import { IItemResponse, ISiteSettings } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const siteSettingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSiteSettings: builder.query<IItemResponse<ISiteSettings>, void>({
      query: () => ({ url: "/admin/site-settings", method: "GET" }),
      providesTags: [tagTypes.siteSettings],
    }),
    updateSiteSwitch: builder.mutation({
      query: (req) => ({ url: `/admin/site-settings/switches/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.siteSettings],
    }),
    updateInbox: builder.mutation({
      query: (req) => ({ url: `/admin/site-settings/inboxes/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.siteSettings],
    }),
    uploadSiteDocument: builder.mutation({
      query: (req) => ({ url: `/admin/site-settings/documents/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.siteSettings],
    }),
  }),
});

export const {
  useGetSiteSettingsQuery,
  useUpdateSiteSwitchMutation,
  useUpdateInboxMutation,
  useUploadSiteDocumentMutation,
} = siteSettingsApi;

export default siteSettingsApi;
