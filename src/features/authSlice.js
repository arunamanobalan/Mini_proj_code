import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  user: null,
  isLoggedIn: false,
  loginTime: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    registerUser(state, action) {
      state.users.push(action.payload);
    },

    login(state, action) {
      state.user = action.payload.user;
      state.isLoggedIn = true;
      state.loginTime = action.payload.loginTime;
    },

    logout(state) {
      state.user = null;
      state.isLoggedIn = false;
      state.loginTime = null;
    },
  },
});

// ✅ IMPORTANT: named exports
export const { registerUser, login, logout } = authSlice.actions;

// default export reducer
export default authSlice.reducer;