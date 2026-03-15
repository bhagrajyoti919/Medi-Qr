import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type UserState = {
  id?: string;
  token?: string;
};

const slice = createSlice({
  name: 'user',
  initialState: { id: undefined, token: undefined } as UserState,
  reducers: {
    setUser(state, action: PayloadAction<UserState>) {
      return { ...state, ...action.payload };
    },
    clearUser() {
      return { id: undefined, token: undefined };
    },
  },
});

export const { setUser, clearUser } = slice.actions;
export default slice.reducer;
