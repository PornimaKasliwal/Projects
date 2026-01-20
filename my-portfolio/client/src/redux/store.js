import { configureStore } from "@reduxjs/toolkit";
import { publicApi } from "./public.api";


const reduxStore = configureStore({
    reducer: {
        [publicApi.reducerPath]: publicApi.reducer,
    },
    middleware: def => [...def(), publicApi.middleware]
})

export default reduxStore