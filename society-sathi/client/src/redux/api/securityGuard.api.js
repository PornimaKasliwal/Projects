import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const securityGuardApi = createApi({
    reducerPath: "securityGuardApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/securityGuard` }),
    tagTypes: ["securityGuard"],
    endpoints: (builder) => {
        return {
            getAllResidential: builder.query({
                query: () => {
                    return {
                        url: "/get-all-residential",
                        method: "GET"
                    }
                },
                providesTags: ["securityGuard"]
            }),

            guestInformation: builder.mutation({
                query: userData => {
                    return {
                        url: "/guest-information",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["securityGuard"]
            }),

        }
    }
})

export const { useLazyGetAllResidentialQuery, useGuestInformationMutation } = securityGuardApi
