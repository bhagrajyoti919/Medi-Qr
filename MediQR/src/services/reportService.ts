import api from './api';

export async function fetchReports(profileId: string) {
  const res = await api.get(`/profiles/${profileId}/reports?sort=desc`);
  return res.data;
}

export async function uploadReport(profileId: string, file: { uri: string; fileName: string }) {
  // simple example: backend returns signed URL
  const { data } = await api.post('/reports', { profileId, fileName: file.fileName });
  const { uploadUrl, report } = data;

  // upload binary to uploadUrl
  const blob = await (await fetch(file.uri)).blob();
  await fetch(uploadUrl, { method: 'PUT', body: blob });

  // confirm upload
  await api.post(`/reports/${report.id}/confirm`);
  return report;
}