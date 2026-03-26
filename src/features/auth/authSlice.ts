import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TAuth } from "../../types/slices";
import { RootState } from "../../store";

const initialState: TAuth = {
  accessToken: null,
  isAuthenticated: false,
};

export const counterSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthState: (_, action: PayloadAction<TAuth>) => {
      return action.payload;
    },
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken += action.payload;
    },
    setIsAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    clearAuthState: () => {
      return initialState;
    },
  },
});

export const {
  setAuthState,
  setAccessToken,
  setIsAuthenticated,
  clearAuthState,
} = counterSlice.actions;
export const selectAuthState = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
export const selectAccessToken = (state: RootState) => state.auth.accessToken;
export default counterSlice.reducer;
