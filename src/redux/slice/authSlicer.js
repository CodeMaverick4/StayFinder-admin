import { createSlice } from "@reduxjs/toolkit";

const authSlicer = createSlice({
    name: "userDetails",
    initialState: { user: null, token: null },
    reducers: {
        login: (state, action) => {
            state.user = action.payload.user
            state.token = action.payload.token
        },

        logout: (state, action) => {
            state.user = null
            state.token = null
        }
    }
});

export const { login, logout } = authSlicer.actions
export default authSlicer.reducer;
