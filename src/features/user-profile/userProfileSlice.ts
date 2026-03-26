import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TUserProfile } from "../../types/slices";

const initialState: TUserProfile = {
  firstName: "ikram",
  lastName: "dadoune",
  email: "d.ikram@esi-sba.dz",
  profilePic: "/src/assets/images/home/dump-user.png",
};

export const counterSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    setUserProfile: (_, action: PayloadAction<TUserProfile>) => {
      return action.payload;
    },
    clearUserProfile: () => {
      return initialState;
    },
  },
});

export const { setUserProfile, clearUserProfile } = counterSlice.actions;
export default counterSlice.reducer;
