import { configureStore } from "@reduxjs/toolkit";
import dogReducer from "../features/dogs/dogSlice";

export const store = configureStore({
  reducer: {
    dogs: dogReducer,
  },
});