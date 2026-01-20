import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/auth`, credentials: "include" }),
    tagTypes: ["auth"],
    endpoints: (builder) => {
        return {
            /* -------- Admin Auth Start --------*/

            adminLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/admin-login",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

            adminLogout: builder.mutation({
                query: () => {
                    return {
                        url: "/admin-logout",
                        method: "POST",
                    }
                },
                invalidatesTags: ["auth"]
            }),

            /* -------- Admin Auth End --------*/

            /* -------- Secreatry Auth Start --------*/

            secreatryRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/secreatry-register",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

            secreatryLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/secreatry-login",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

            secreatryLogout: builder.mutation({
                query: () => {
                    return {
                        url: "/secreatry-logout",
                        method: "POST",
                    }
                },
                invalidatesTags: ["auth"]
            }),

            /* -------- Secreatry Auth End --------*/

            /* -------- Residential Auth Start --------*/

            residentialRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/residential-register",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

            residentialLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/residential-login",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

            residentialLogout: builder.mutation({
                query: () => {
                    return {
                        url: "/residential-logout",
                        method: "POST",
                    }
                },
                invalidatesTags: ["auth"]
            }),

            /* -------- Residential Auth End --------*/

            /* -------- Security Guard Auth Start --------*/

            securityGuardRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/securityGuard-register",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

            securityGuardLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/securityGuard-login",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["auth"]
            }),

            securityGuardLogout: builder.mutation({
                query: () => {
                    return {
                        url: "/securityGuard-logout",
                        method: "POST",
                    }
                },
                invalidatesTags: ["auth"]
            }),

            /* -------- Security Guard Auth End --------*/
        }
    }
})

export const {
    useAdminLoginMutation,
    useAdminLogoutMutation,

    useSecreatryRegisterMutation,
    useSecreatryLoginMutation,
    useSecreatryLogoutMutation,

    useResidentialRegisterMutation,
    useResidentialLoginMutation,
    useResidentialLogoutMutation,

    useSecurityGuardRegisterMutation,
    useSecurityGuardLoginMutation,
    useSecurityGuardLogoutMutation
} = authApi
