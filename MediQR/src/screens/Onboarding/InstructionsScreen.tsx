import React from 'react';
import { View, Text, StyleSheet, Button, Image } from 'react-native';
import { useDispatch } from 'react-redux';
import { setProfile } from '../../store/profileSlice';

const InstructionsScreen: React.FC<any> = ({ navigation }) => {
  const dispatch = useDispatch();

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', padding: 30 },
    content: { alignItems: 'center' },
    title: { fontSize: 32, fontWeight: '700', marginBottom: 20, color: '#2c3e50' },
    text: { fontSize: 18, textAlign: 'center', marginBottom: 40, color: '#666', lineHeight: 26 },
    buttonContainer: { width: '100%' }
  });

  const skipToMain = () => {
    // Set a mock profile to allow access to the main page, matching Medi-Qr-main defaults
    dispatch(setProfile({
      id: 'guest-user',
      fullName: 'John Doe',
      patientId: '#12345',
      age: '35',
      gender: 'Male',
      bloodGroup: 'O+',
      email: 'john.doe@email.com',
      phone: '+91 9876543210',
      address: '123 Main Street, City, State - 110001',
      emergencyContact: '+91 9876543211',
      medicalConditions: 'None',
      allergies: 'None',
      profilePhoto: 'https://i.pravatar.cc/150?img=12'
    }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome!</Text>
        <Text style={styles.text}>
          This is the first page with important information about our service. Scan your QR to fetch your profile and reports.
        </Text>
        
        <View style={styles.buttonContainer}>
          <Button title="Scan QR" onPress={() => navigation.navigate('QRScanner')} color="#2c3e50" />
          <View style={{ height: 12 }} />
          <Button title="Skip to Main Page" color="#666" onPress={skipToMain} />
        </View>
      </View>
    </View>
  );
};

export default InstructionsScreen;
