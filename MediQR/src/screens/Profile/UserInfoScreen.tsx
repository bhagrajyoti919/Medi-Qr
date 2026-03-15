import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAppSelector } from '../../store/hooks';

const UserInfoScreen: React.FC = () => {
  const profile = useAppSelector(s => s.profile.profile);

  const InfoRow = ({ label, value }: { label: string; value?: string }) => (
    <View style={styles.infoRow}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={styles.value}>{value || 'Not provided'}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>User Information</Text>
      
      <View style={styles.card}>
        <InfoRow label="Full Name" value={profile?.fullName} />
        <InfoRow label="Patient ID" value={profile?.patientId} />
        <InfoRow label="Age" value={profile?.age} />
        <InfoRow label="Gender" value={profile?.gender} />
        <InfoRow label="Blood Group" value={profile?.bloodGroup} />
        <InfoRow label="Email" value={profile?.email} />
        <InfoRow label="Phone" value={profile?.phone} />
        <InfoRow label="Address" value={profile?.address} />
        <InfoRow label="Emergency Contact" value={profile?.emergencyContact} />
        <InfoRow label="Medical Conditions" value={profile?.medicalConditions} />
        <InfoRow label="Allergies" value={profile?.allergies} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20, color: '#2c3e50' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { fontSize: 14, color: '#666', fontWeight: '600', flex: 1 },
  value: { fontSize: 14, color: '#333', flex: 2, textAlign: 'right' },
});

export default UserInfoScreen;
