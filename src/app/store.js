import { configureStore } from "@reduxjs/toolkit";
import labReducer from "../features/labs/labSlice";

export const store = configureStore({
  reducer: { labs: labReducer }
});
