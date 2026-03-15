import api from './api';

export async function fetchProfileFromQR(token: string) {
  // token could be a UUID or signed token. Backend resolves it to profile + reports
  const res = await api.get(`/qr/${encodeURIComponent(token)}`);
  return res.data;
}