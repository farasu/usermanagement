import { createSlice } from "@reduxjs/toolkit";

const initState = [];

const TaskSlices = createSlice({
  name: "tasks",
  initialState: initState,
  reducers: {
    Add: (state, action) => {
      state.push({id: Date.now(), task: action.payload });
    },

    Remove: (state, action) => {
      return state.filter((task) => task.id != action.payload);
    },
  },
});

export default TaskSlices;
