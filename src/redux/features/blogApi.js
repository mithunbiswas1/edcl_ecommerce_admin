// src/redux/features/demoApi.js

import { apiSlice } from "@/redux/apiSlice/apiSlice";
import { endpoints } from "../apiSlice/endpoints";

export const blogApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // post blog api data
    createBlogApi: builder.mutation({
      query: (formData) => ({
        url: endpoints.blogs.create,
        method: "POST",
        body: formData,
      }),
    }),

    // get blog api data
    getBlogApi: builder.query({
      query: () => ({
        url: endpoints.blogs.getBlogs,
        method: "GET",
      }),
    }),

    // get blog single api data
    getSingleBlogApi: builder.query({
      query: (id) => ({
        url: `${endpoints.blogs.getByBlogId}/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateBlogApiMutation,
  useGetBlogApiQuery,
  useGetSingleBlogApiQuery,
} = blogApi;
