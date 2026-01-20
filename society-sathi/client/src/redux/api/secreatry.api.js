import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const secreatryApi = createApi({
    reducerPath: "secreatryApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/secretary`, credentials: "include" }),
    tagTypes: ["secreatry"],
    endpoints: (builder) => {
        return {
            GetAllResidential: builder.query({
                query: () => {
                    return {
                        url: "/get-all-residents",
                        method: "GET"
                    }
                },
                providesTags: ["secreatry"]
            }),

            createMaintenance: builder.mutation({
                query: maintenanceData => {
                    return {
                        url: "/create-maintenance",
                        method: "POST",
                        body: maintenanceData
                    }
                },
                invalidatesTags: ["secreatry"]
            }),

            getAllMaintenance: builder.query({
                query: () => {
                    return {
                        url: "/get-all-maintenance",
                        method: "GET"
                    }
                },
                providesTags: ["secreatry"]
            }),

            getAllPayment: builder.query({
                query: () => {
                    return {
                        url: "/get-all-payment",
                        method: "GET"
                    }
                },
                providesTags: ["secreatry"]
            }),

            addEvent: builder.mutation({
                query: eventData => {
                    return {
                        url: "/add-event",
                        method: "POST",
                        body: eventData
                    }
                },
                invalidatesTags: ["secreatry"]
            }),

            getAllEvent: builder.query({
                query: () => {
                    return {
                        url: "/get-all-event",
                        method: "GET"
                    }
                },
                providesTags: ["secreatry"]
            }),
        }
    }
})

export const {
    useLazyGetAllResidentialQuery,
    useCreateMaintenanceMutation,
    useLazyGetAllMaintenanceQuery,
    useLazyGetAllPaymentQuery,
    useAddEventMutation,
    useLazyGetAllEventQuery
} = secreatryApi
