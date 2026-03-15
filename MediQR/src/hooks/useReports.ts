import { useAppSelector } from '../store/hooks';

export default function useReports() {
  const reports = useAppSelector(s => s.reports.reports);
  return reports;
}
