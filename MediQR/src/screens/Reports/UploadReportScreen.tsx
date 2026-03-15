import React, { useState } from 'react';
import { View, Button, Image, StyleSheet, Text, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { uploadReport } from '../../services/reportService';
import { useAppSelector } from '../../store/hooks';

const UploadReportScreen: React.FC<any> = ({ navigation }) => {
  const profile = useAppSelector(s => s.profile.profile);
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera access is required to take photos.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ 
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7 
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const submit = async () => {
    if (!image || !profile) return;
    await uploadReport(profile.id, { uri: image, fileName: 'report.jpg' });
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Upload Medical Report</Text>
      <Text style={styles.subtitle}>Choose an option to add a new medical report to your profile.</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
          <Ionicons name="images-outline" size={32} color="#2c3e50" />
          <Text style={styles.buttonLabel}>Pick from Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={takePhoto}>
          <Ionicons name="camera-outline" size={32} color="#2c3e50" />
          <Text style={styles.buttonLabel}>Take Photo</Text>
        </TouchableOpacity>
      </View>

      {image ? (
        <View style={styles.previewContainer}>
          <Image source={{ uri: image }} style={styles.preview} />
          <TouchableOpacity style={styles.removeButton} onPress={() => setImage(null)}>
            <Ionicons name="close-circle" size={24} color="#e74c3c" />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.placeholder}>
          <Ionicons name="document-text-outline" size={64} color="#ccc" />
          <Text style={styles.placeholderText}>No image selected</Text>
        </View>
      )}

      <TouchableOpacity 
        style={[styles.uploadButton, !image && styles.disabledButton]} 
        onPress={submit} 
        disabled={!image}
      >
        <Text style={styles.uploadButtonText}>Upload Report</Text>
      </TouchableOpacity>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#2c3e50', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 30 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  actionButton: {
    flex: 0.48,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonLabel: { marginTop: 10, fontSize: 14, fontWeight: '600', color: '#2c3e50' },
  previewContainer: { position: 'relative', width: '100%', borderRadius: 15, overflow: 'hidden', marginBottom: 30 },
  preview: { width: '100%', height: 350, resizeMode: 'cover' },
  removeButton: { position: 'absolute', top: 10, right: 10, backgroundColor: '#fff', borderRadius: 12 },
  placeholder: {
    width: '100%',
    height: 350,
    backgroundColor: '#fff',
    borderRadius: 15,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  placeholderText: { marginTop: 10, color: '#999', fontSize: 16 },
  uploadButton: { backgroundColor: '#27ae60', padding: 18, borderRadius: 12, alignItems: 'center' },
  disabledButton: { backgroundColor: '#ccc' },
  uploadButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});

export default UploadReportScreen;