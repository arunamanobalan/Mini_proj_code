import { configureStore } from "@reduxjs/toolkit";
import articleReducer from "../features/articleSlice";
import authReducer from "../features/authSlice"


export const store = configureStore({
  reducer: {
    articles: articleReducer,
    auth: authReducer,
  },
});