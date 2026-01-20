import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const residentialApi = createApi({
    reducerPath: "residentialApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/residential` }),
    tagTypes: ["residential"],
    endpoints: (builder) => {
        return {
            getFlatDetails: builder.query({
                query: () => {
                    return {
                        url: "/get-flat-details",
                        method: "GET"
                    }
                },
                providesTags: ["residential"]
            }),

            getPaymentHistory: builder.query({
                query: () => {
                    return {
                        url: "/get-payment-history",
                        method: "GET"
                    }
                },
                providesTags: ["residential"]
            }),

            payMaintenance: builder.mutation({
                query: maintenanceData => {
                    return {
                        url: "/pay-maintenance",
                        method: "POST",
                        body: maintenanceData
                    }
                },
                invalidatesTags: ["residential"]
            }),

        }
    }
})

export const {
    useLazyGetFlatDetailsQuery,
    useLazyGetPaymentHistoryQuery,
    usePayMaintenanceMutation
} = residentialApi
