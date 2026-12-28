import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/es/storage";
import authReducer from "../slices/authSlice";
import bookReducer from "../slices/bookSlice";
import authorReducer from "../slices/authorSlice";
import categoriesReducer from "../slices/categorySlice";
import cartReducer from "../slices/cartSlice";
import couponReducer from "../slices/couponSlice";
import { orderApi } from "../api";
import { bookApi } from "../bookApi";
import { setupListeners } from "@reduxjs/toolkit/query";

const authPersistConfig = {
    key: "auth",
    storage,
};
const persistedAuthReducer = persistReducer(authPersistConfig,authReducer);
const rootReducer = combineReducers({
    auth: persistedAuthReducer,
     book: bookReducer,
    author: authorReducer,
    category: categoriesReducer,
    cart: cartReducer,
    coupon: couponReducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [bookApi.reducerPath]:bookApi.reducer
});

export const store = configureStore({
    reducer: rootReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }).concat(orderApi.middleware).concat(bookApi.middleware),
});

export const persistor = persistStore(store);
setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;