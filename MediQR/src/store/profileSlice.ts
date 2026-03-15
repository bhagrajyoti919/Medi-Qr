import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Profile, DoctorInfo, HistoryItem } from '../models/types';

interface ProfileState {
  profile: Profile | null;
  doctorInfo: DoctorInfo | null;
  patientHistory: HistoryItem[];
}

const initialState: ProfileState = {
  profile: null,
  doctorInfo: {
    name: 'Dr. Sarah Smith',
    specialization: 'Cardiologist',
    experience: '15 years',
    clinic: 'City Medical Center',
    phone: '+91 9123456789',
    availability: 'Mon-Fri, 10:00 AM - 4:00 PM'
  },
  patientHistory: []
};

const slice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile(state, action: PayloadAction<Profile>) {
      state.profile = action.payload;
    },
    updateProfileFields(state, action: PayloadAction<Partial<Profile>>) {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    setDoctorInfo(state, action: PayloadAction<DoctorInfo>) {
      state.doctorInfo = action.payload;
    },
    setPatientHistory(state, action: PayloadAction<HistoryItem[]>) {
      state.patientHistory = action.payload;
    },
    addHistoryItem(state, action: PayloadAction<HistoryItem>) {
      state.patientHistory = [action.payload, ...state.patientHistory];
    },
    clearProfile(state) {
      state.profile = null;
      state.patientHistory = [];
    },
  },
});

export const { 
  setProfile, 
  updateProfileFields, 
  setDoctorInfo, 
  setPatientHistory, 
  addHistoryItem, 
  clearProfile 
} = slice.actions;
export default slice.reducer;
