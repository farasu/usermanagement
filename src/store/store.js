import { configureStore } from "@reduxjs/toolkit";
import UserSlices from "../slices/UserSlices";
import TaskSlices from "../slices/TaskSlices";

const store = configureStore({
  reducer: {
    users: UserSlices.reducer,
    tasks: TaskSlices.reducer
  }
});

export default store;