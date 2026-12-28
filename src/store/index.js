import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "./job-slice";
import uiSlice from "./ui-slice";

const store = configureStore({
  reducer: {
    job: jobSlice.reducer,
    ui: uiSlice.reducer,
  },
});

export default store;
