import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "./slices/studentSlice";
import authReducer from "./slices/authSlice";

const store = configureStore({
  reducer: {
    student: studentReducer,
    auth: authReducer,
  },
});

export default store;