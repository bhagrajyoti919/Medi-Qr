export type Profile = {
  id: string;
  fullName: string;
  patientId: string;
  age: string;
  gender: string;
  bloodGroup: string;
  email: string;
  phone: string;
  address: string;
  emergencyContact: string;
  medicalConditions: string;
  allergies: string;
  profilePhoto?: string;
};

export type DoctorInfo = {
  name: string;
  specialization: string;
  experience: string;
  clinic: string;
  phone: string;
  availability: string;
};

export type HistoryItem = {
  id: string;
  date: string;
  title: string;
  description: string;
};

export type Report = {
  id: string;
  profileId: string;
  title?: string;
  notes?: string;
  fileUrl?: string;
  createdAt: string;
};
