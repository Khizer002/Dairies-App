import { configureStore } from "@reduxjs/toolkit"
import dairyReducer from "../features/Dairy_slice"
export const store = configureStore({
    reducer: {
        dairy:dairyReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store