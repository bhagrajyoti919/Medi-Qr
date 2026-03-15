import { useAppSelector } from '../store/hooks';

export default function useProfile() {
  const profile = useAppSelector(s => s.profile.profile);
  return profile;
}
