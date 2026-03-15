import { useEffect } from 'react';
import { AppState } from 'react-native';
import { clearTransient } from '../utils/storage';
import store from '../store';
import { clearProfile } from '../store/profileSlice';
import { clearReports } from '../store/reportSlice';

export default function useAppLifecycle() {
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => {
      if (state === 'background' || state === 'inactive') {
        // clear transient storage and redux profile/reports
        clearTransient();
        store.dispatch(clearProfile());
        store.dispatch(clearReports());
      }
    });
    return () => sub.remove();
  }, []);
}