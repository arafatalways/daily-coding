import { baseApi } from "@/redux/baseApi";

const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    create: builder.mutation({
      query: (data) => ({
        url: "/blog/create", // or "/blogs" → তোমার backend অনুযায়ী
        method: "POST",
        data,
      }),
      invalidatesTags: ["BLOG"],
    }),
  }),
});

export const { useCreateMutation } = blogApi;
