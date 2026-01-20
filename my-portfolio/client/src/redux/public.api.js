import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const publicApi = createApi({
    reducerPath: "publicApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/public`,
        credentials: "include"
    }),
    // tagTypes: ["tagName"]
    endpoints: (builder) => {
        return {
            sendMail: builder.mutation({
                query: userData => {
                    return {
                        url: "/send-mail",
                        method: "POST",
                        body: userData
                    }
                },
            }),

        }
    }
})

export const { useSendMailMutation } = publicApi
