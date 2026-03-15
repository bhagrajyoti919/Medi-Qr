import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import useProfile from '../hooks/useProfile';

const ProfileCard: React.FC = () => {
  const profile = useProfile();
  if (!profile) return null;
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{profile.name || 'Unknown'}</Text>
      {profile?.dob && <Text style={styles.sub}>DOB: {profile.dob}</Text>}
      {profile?.bloodGroup && <Text style={styles.sub}>Blood Group: {profile.bloodGroup}</Text>}
      {profile?.emergencyContact && <Text style={styles.sub}>Emergency: {profile.emergencyContact}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 2 },
  name: { fontSize: 18, fontWeight: '600' },
  sub: { fontSize: 14, marginTop: 4 },
});

export default ProfileCard;
