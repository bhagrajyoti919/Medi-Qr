import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './profileSlice';
import reportReducer from './reportSlice';
import userReducer from './userSlice';

const store = configureStore({
  reducer: { user: userReducer, profile: profileReducer, reports: reportReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;