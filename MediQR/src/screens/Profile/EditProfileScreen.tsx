import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, ScrollView, Alert } from 'react-native';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { updateProfile } from '../../services/profileService';
import { setProfile } from '../../store/profileSlice';
import { Profile } from '../../models/types';

const EditProfileScreen: React.FC<any> = ({ navigation }) => {
  const profile = useAppSelector(s => s.profile.profile);
  const dispatch = useAppDispatch();

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    content: { padding: 20 },
    title: { fontSize: 24, fontWeight: '700', marginBottom: 20, color: '#2c3e50' },
    formGroup: { marginBottom: 15 },
    label: { fontSize: 14, color: '#666', marginBottom: 5, fontWeight: '600' },
    input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, fontSize: 16, color: '#333' },
    textArea: { textAlignVertical: 'top', minHeight: 80 },
  });

  const [formData, setFormData] = useState<Partial<Profile>>({
    fullName: profile?.fullName || '',
    patientId: profile?.patientId || '',
    age: profile?.age || '',
    gender: profile?.gender || '',
    bloodGroup: profile?.bloodGroup || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
    address: profile?.address || '',
    emergencyContact: profile?.emergencyContact || '',
    medicalConditions: profile?.medicalConditions || '',
    allergies: profile?.allergies || '',
  });

  const handleChange = (field: keyof Profile, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const save = async () => {
    if (!profile) return;
    try {
      const updated = await updateProfile(profile.id, formData);
      dispatch(setProfile(updated));
      Alert.alert('Success', 'Profile updated successfully');
      navigation.goBack();
    } catch (err) {
      console.warn(err);
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Edit Profile</Text>
      
      <View style={styles.formGroup}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} value={formData.fullName} onChangeText={v => handleChange('fullName', v)} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Patient ID</Text>
        <TextInput style={styles.input} value={formData.patientId} onChangeText={v => handleChange('patientId', v)} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Age</Text>
        <TextInput style={styles.input} value={formData.age} onChangeText={v => handleChange('age', v)} keyboardType="numeric" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Gender</Text>
        <TextInput style={styles.input} value={formData.gender} onChangeText={v => handleChange('gender', v)} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Blood Group</Text>
        <TextInput style={styles.input} value={formData.bloodGroup} onChangeText={v => handleChange('bloodGroup', v)} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} value={formData.email} onChangeText={v => handleChange('email', v)} keyboardType="email-address" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Phone</Text>
        <TextInput style={styles.input} value={formData.phone} onChangeText={v => handleChange('phone', v)} keyboardType="phone-pad" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Address</Text>
        <TextInput style={[styles.input, styles.textArea]} value={formData.address} onChangeText={v => handleChange('address', v)} multiline numberOfLines={3} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Emergency Contact</Text>
        <TextInput style={styles.input} value={formData.emergencyContact} onChangeText={v => handleChange('emergencyContact', v)} keyboardType="phone-pad" />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Medical Conditions</Text>
        <TextInput style={[styles.input, styles.textArea]} value={formData.medicalConditions} onChangeText={v => handleChange('medicalConditions', v)} multiline numberOfLines={3} />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Allergies</Text>
        <TextInput style={[styles.input, styles.textArea]} value={formData.allergies} onChangeText={v => handleChange('allergies', v)} multiline numberOfLines={2} />
      </View>

      <Button title="Save Profile" onPress={save} color="#27ae60" />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default EditProfileScreen;
