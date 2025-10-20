// src/redux/features/demoApi.js

import { apiSlice } from "@/redux/apiSlice/apiSlice";
import { endpoints } from "../apiSlice/endpoints";

export const authApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // auth login api data
    loginAuthApi: builder.mutation({
      query: (formData) => ({
        url: endpoints.auth.login,
        method: "POST",
        body: formData,
      }),
    }),

    // auth register api data
    registerAuthApi: builder.mutation({
      query: (formData) => ({
        url: endpoints.auth.register,
        method: "POST",
        body: formData,
      }),
    }),

    // auth logout api data
    logoutAuthApi: builder.mutation({
      query: () => ({
        url: endpoints.auth.logout,
        method: "POST",
      }),
    }),
  }),
});

export const { useLoginAuthApiMutation, useRegisterAuthApiMutation } = authApi;
