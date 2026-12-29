import { IListResponse, IRestaurant } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const restaurantApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRestaurants: builder.query<IListResponse<IRestaurant>, void>({
      query: () => ({ url: "/admin/restaurants", method: "GET" }),
      providesTags: [tagTypes.restaurant],
    }),
    createRestaurant: builder.mutation({
      query: (req) => ({ url: "/admin/restaurants", method: "POST", body: req.body }),
      invalidatesTags: [tagTypes.restaurant],
    }),
    updateRestaurant: builder.mutation({
      query: (req) => ({ url: `/admin/restaurants/${req.params.id}`, method: "PATCH", body: req.body }),
      invalidatesTags: [tagTypes.restaurant],
    }),
    deleteRestaurant: builder.mutation({
      query: (req) => ({ url: `/admin/restaurants/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: [tagTypes.restaurant],
    }),
  }),
});

export const { useGetRestaurantsQuery, useCreateRestaurantMutation, useUpdateRestaurantMutation, useDeleteRestaurantMutation } = restaurantApi;

export default restaurantApi;
