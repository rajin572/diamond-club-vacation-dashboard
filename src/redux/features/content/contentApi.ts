import { IContentItem, IListResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetContentArgs {
  collection: string;
  scope?: string;
  hotelId?: string;
  page?: number;
  limit?: number;
  searchParams?: string;
}

const contentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getContent: builder.query<IListResponse<IContentItem>, GetContentArgs>({
      query: ({ collection, ...params }) => ({ url: `/admin/content/${collection}`, method: "GET", params }),
      providesTags: (_result, _error, { collection }) => [{ type: tagTypes.content, id: collection }],
    }),
    createContent: builder.mutation({
      query: (req) => ({ url: `/admin/content/${req.params.collection}`, method: "POST", body: req.body }),
      invalidatesTags: (_result, _error, req) => [{ type: tagTypes.content, id: req.params.collection }],
    }),
    updateContent: builder.mutation({
      query: (req) => ({ url: `/admin/content/${req.params.collection}/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: (_result, _error, req) => [{ type: tagTypes.content, id: req.params.collection }],
    }),
    moveContent: builder.mutation({
      query: (req) => ({
        url: `/admin/content/${req.params.collection}/${req.params.id}/position`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: (_result, _error, req) => [{ type: tagTypes.content, id: req.params.collection }],
    }),
    deleteContent: builder.mutation({
      query: (req) => ({ url: `/admin/content/${req.params.collection}/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: (_result, _error, req) => [{ type: tagTypes.content, id: req.params.collection }],
    }),
  }),
});

export const {
  useGetContentQuery,
  useCreateContentMutation,
  useUpdateContentMutation,
  useMoveContentMutation,
  useDeleteContentMutation,
} = contentApi;

export default contentApi;
