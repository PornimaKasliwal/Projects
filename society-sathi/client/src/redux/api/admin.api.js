import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const adminApi = createApi({
    reducerPath: "adminApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/admin`, credentials: "include" }),
    tagTypes: ["admin"],
    endpoints: (builder) => {
        return {
            getSocietyDetails: builder.query({
                query: () => {
                    return {
                        url: "/get-society-details",
                        method: "GET"
                    }
                },
                providesTags: ["admin"]
            }),

            secretaryAccess: builder.mutation({
                query: userData => {
                    return {
                        url: `/secretary-access/${userData._id}`,
                        method: "PATCH",
                        body: userData
                    }
                },
                invalidatesTags: ["admin"]
            }),

        }
    }
})

export const { useLazyGetSocietyDetailsQuery, useSecretaryAccessMutation } = adminApi
