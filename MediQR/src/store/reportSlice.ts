import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'reports',
  initialState: { reports: [] as any[] },
  reducers: {
    setReports(state, action: PayloadAction<any[]>) {
      state.reports = action.payload;
    },
    addReport(state, action: PayloadAction<any>) {
      state.reports = [action.payload, ...state.reports];
    },
    clearReports(state) {
      state.reports = [];
    },
  },
});

export const { setReports, addReport, clearReports } = slice.actions;
export default slice.reducer;