export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString();
}

export function sortReportsDesc<T extends { createdAt: string }>(reports: T[]) {
  return [...reports].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
