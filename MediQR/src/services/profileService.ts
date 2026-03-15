import api from './api';

export async function updateProfile(id: string, data: any) {
  const res = await api.put(`/profiles/${id}`, data);
  return res.data;
}