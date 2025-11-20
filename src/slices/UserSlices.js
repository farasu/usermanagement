import { createSlice } from "@reduxjs/toolkit";

const initState = [];

const UserSlices = createSlice({
    name: 'users',
    initialState: initState,
    reducers: {
        add: (state, action) => {
            state.push({id: Date.now(), name: action.payload})
        },

        remove: (state, action) =>{
            return state.filter((user)=> user.id != action.payload);
        }
    }
});

export default UserSlices;