import { IListResponse, INewsItem } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const newsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNews: builder.query<IListResponse<INewsItem>, void>({
      query: () => ({ url: "/admin/news", method: "GET" }),
      providesTags: [tagTypes.news],
    }),
    createNews: builder.mutation({
      query: (req) => ({ url: "/admin/news", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.news],
    }),
    updateNews: builder.mutation({
      query: (req) => ({ url: `/admin/news/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.news],
    }),
    deleteNews: builder.mutation({
      query: (req) => ({ url: `/admin/news/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: [tagTypes.news],
    }),
  }),
});

export const { useGetNewsQuery, useCreateNewsMutation, useUpdateNewsMutation, useDeleteNewsMutation } = newsApi;

export default newsApi;
