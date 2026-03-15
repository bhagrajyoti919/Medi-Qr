import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { API_BASE } from '../../constants/config';

const symptomsList = [
  "fever", "cough", "headache", "fatigue", "loss of smell", 
  "joint pain", "rash", "vomiting", "diarrhea", "stomach pain", 
  "nausea", "sensitivity to light", "sore throat", "runny nose", 
  "chills", "sweating"
];

const medicineSuggestions: Record<string, string[]> = {
  "Flu": ["Paracetamol (for fever)", "Antihistamines", "Cough Syrup", "Vitamin C"],
  "COVID-19": ["Paracetamol", "Zinc Supplements", "Vitamin D", "Consult Doctor immediately"],
  "Dengue": ["Paracetamol (Avoid Ibuprofen/Aspirin)", "Hydration Salts", "Papaya leaf extract (Traditional)"],
  "Food Poisoning": ["Oral Rehydration Salts (ORS)", "Anti-diarrheal medication", "Probiotics"],
  "Migraine": ["Pain Relievers (Sumatriptan)", "Anti-nausea medication", "Magnesium supplements"],
  "Common Cold": ["Decongestants", "Throat Lozenges", "Saline Nasal Spray"],
  "Malaria": ["Antimalarial drugs (Consult Doctor)", "Fever reducers", "Fluid replacement"]
};

const DiseasePredictorScreen: React.FC = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[] | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    content: { padding: 20 },
    title: { fontSize: 24, fontWeight: '700', color: '#2c3e50', marginBottom: 10 },
    subtitle: { fontSize: 16, color: '#666', marginBottom: 20 },
    symptomsGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
    symptomTag: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      borderRadius: 20,
      backgroundColor: '#fff',
      borderWidth: 1,
      borderColor: '#ddd',
      margin: 5,
    },
    selectedTag: {
      backgroundColor: '#27ae60',
      borderColor: '#27ae60',
    },
    symptomText: { color: '#333', fontSize: 14 },
    selectedText: { color: '#fff', fontWeight: '600' },
    predictButton: {
      backgroundColor: '#2c3e50',
      padding: 15,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 10,
    },
    predictButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    resultsCard: {
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: 20,
      marginTop: 25,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    resultsTitle: { fontSize: 18, fontWeight: '700', color: '#2c3e50', marginBottom: 15 },
    diseaseRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    diseaseName: { fontSize: 16, color: '#333', fontWeight: '500' },
    probability: { fontSize: 16, color: '#27ae60', fontWeight: '700' },
    suggestionButton: {
      backgroundColor: '#3b53ff',
      padding: 12,
      borderRadius: 10,
      marginTop: 20,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    suggestionButtonText: { color: '#fff', fontWeight: '700', marginLeft: 8 },
    resetButton: { marginTop: 15, alignItems: 'center' },
    resetText: { color: '#e74c3c', fontWeight: '600' },
    // Modal Styles
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    modalContent: {
      backgroundColor: '#fff',
      borderRadius: 20,
      padding: 25,
      width: '100%',
      maxHeight: '80%',
    },
    modalTitle: { fontSize: 22, fontWeight: '700', color: '#2c3e50', marginBottom: 15 },
    modalSubtitle: { fontSize: 14, color: '#e74c3c', marginBottom: 20, fontStyle: 'italic' },
    diseaseMedSection: { marginBottom: 20 },
    diseaseMedTitle: { fontSize: 18, fontWeight: '700', color: '#27ae60', marginBottom: 10 },
    medItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
    medText: { fontSize: 15, color: '#333', marginLeft: 10 },
    closeModalButton: {
      backgroundColor: '#2c3e50',
      padding: 15,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 10,
    },
    closeModalText: { color: '#fff', fontWeight: '700' },
  });

  const toggleSymptom = (symptom: string) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(prev => prev.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms(prev => [...prev, symptom]);
    }
  };

  const handlePredict = async () => {
    if (selectedSymptoms.length === 0) {
      Alert.alert('Selection Required', 'Please select at least one symptom.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/predict`, {
        symptoms: selectedSymptoms
      });
      setResults(response.data.top_diseases);
    } catch (err) {
      Alert.alert('Error', 'Could not reach prediction service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Disease Predictor</Text>
      <Text style={styles.subtitle}>Select your symptoms to see potential matches.</Text>

      <View style={styles.symptomsGrid}>
        {symptomsList.map(symptom => {
          const isSelected = selectedSymptoms.includes(symptom);
          return (
            <TouchableOpacity
              key={symptom}
              style={[styles.symptomTag, isSelected && styles.selectedTag]}
              onPress={() => toggleSymptom(symptom)}
            >
              <Text style={[styles.symptomText, isSelected && styles.selectedText]}>
                {symptom.charAt(0).toUpperCase() + symptom.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity 
        style={styles.predictButton} 
        onPress={handlePredict}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.predictButtonText}>Predict Disease</Text>
        )}
      </TouchableOpacity>

      {results && (
        <View style={styles.resultsCard}>
          <Text style={styles.resultsTitle}>Potential Matches</Text>
          {results.map((item, index) => (
            <View key={index} style={styles.diseaseRow}>
              <Text style={styles.diseaseName}>{item.disease}</Text>
              <Text style={styles.probability}>{item.probability}%</Text>
            </View>
          ))}
          
          {results.length > 0 && (
            <TouchableOpacity 
              style={styles.suggestionButton} 
              onPress={() => setModalVisible(true)}
            >
              <Ionicons name="medical" size={20} color="#fff" />
              <Text style={styles.suggestionButtonText}>View Medicine Suggestions</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.resetButton} onPress={() => { setResults(null); setSelectedSymptoms([]); }}>
            <Text style={styles.resetText}>Clear Results</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Medicine Suggestions</Text>
            <Text style={styles.modalSubtitle}>Note: These are general suggestions. Please consult a doctor before taking any medication.</Text>
            
            <ScrollView showsVerticalScrollIndicator={false}>
              {results?.filter(r => r.probability > 0).map((res, i) => (
                <View key={i} style={styles.diseaseMedSection}>
                  <Text style={styles.diseaseMedTitle}>{res.disease} ({res.probability}%)</Text>
                  {medicineSuggestions[res.disease]?.map((med, j) => (
                    <View key={j} style={styles.medItem}>
                      <Ionicons name="checkmark-circle" size={18} color="#27ae60" />
                      <Text style={styles.medText}>{med}</Text>
                    </View>
                  )) || <Text style={styles.medText}>No specific suggestions available.</Text>}
                </View>
              ))}
            </ScrollView>

            <TouchableOpacity 
              style={styles.closeModalButton} 
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeModalText}>Close Suggestions</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default DiseasePredictorScreen;
