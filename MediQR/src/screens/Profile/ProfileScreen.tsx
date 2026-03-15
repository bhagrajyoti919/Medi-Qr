import React from 'react';
import { View, Text, StyleSheet, Button, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import ReportCard from '../../components/ReportCard';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen: React.FC<any> = ({ navigation }) => {
  const profile = useAppSelector(s => s.profile.profile);
  const reports = useAppSelector(s => s.reports.reports);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa' },
    content: { paddingBottom: 20 },
    header: { alignItems: 'center', padding: 30, backgroundColor: '#fff' },
    profilePicContainer: { position: 'relative', marginBottom: 15 },
    profilePic: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#eee' },
    editBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#27ae60', width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#fff' },
    name: { fontSize: 22, fontWeight: '700', color: '#2c3e50' },
    patientId: { fontSize: 14, color: '#666', marginTop: 4 },
    section: { marginTop: 20, paddingHorizontal: 20 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#2c3e50', marginBottom: 15 },
    viewAll: { color: '#27ae60', fontWeight: '600' },
    menuButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, elevation: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 },
    menuIconContainer: { width: 40, height: 40, borderRadius: 8, backgroundColor: '#f0f4f8', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    menuButtonText: { flex: 1, fontSize: 16, fontWeight: '500', color: '#333' },
    emptyReports: { padding: 30, alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, borderStyle: 'dashed', borderWidth: 1, borderColor: '#ccc' },
    emptyText: { color: '#999' },
    uploadButton: { flexDirection: 'row', backgroundColor: '#27ae60', padding: 15, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 15 },
    uploadButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 10 },
  });

  const MenuButton = ({ title, icon, onPress }: { title: string; icon: string; onPress: () => void }) => (
    <TouchableOpacity style={styles.menuButton} onPress={onPress}>
      <View style={styles.menuIconContainer}>
        <Ionicons name={icon as any} size={24} color="#2c3e50" />
      </View>
      <Text style={styles.menuButtonText}>{title}</Text>
      <Ionicons name="chevron-forward" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.profilePicContainer}>
          <Image 
            source={{ uri: profile?.profilePhoto || 'https://i.pravatar.cc/150?img=12' }} 
            style={styles.profilePic} 
          />
          <TouchableOpacity 
            style={styles.editBadge} 
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Ionicons name="pencil" size={14} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.name}>{profile?.fullName || 'John Doe'}</Text>
        <Text style={styles.patientId}>{profile?.patientId || '#12345'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Information</Text>
        <MenuButton title="User Information" icon="person-outline" onPress={() => navigation.navigate('UserInfo')} />
        <MenuButton title="Doctor Information" icon="medical-outline" onPress={() => navigation.navigate('DoctorInfo')} />
        <MenuButton title="Patient History" icon="time-outline" onPress={() => navigation.navigate('PatientHistory')} />
        <MenuButton title="Disease Predictor" icon="fitness-outline" onPress={() => navigation.navigate('DiseasePredictor')} />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Medical Reports</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Reports')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        
        {reports.length === 0 ? (
          <View style={styles.emptyReports}>
            <Text style={styles.emptyText}>No reports uploaded yet.</Text>
          </View>
        ) : (
          reports.slice(0, 3).map((item) => (
            <ReportCard 
              key={item.id}
              report={item} 
              onPress={() => navigation.navigate('ReportDetail', { report: item })} 
            />
          ))
        )}
        
        <TouchableOpacity 
          style={styles.uploadButton} 
          onPress={() => navigation.navigate('UploadReport')}
        >
          <Ionicons name="cloud-upload-outline" size={20} color="#fff" />
          <Text style={styles.uploadButtonText}>Upload New Report</Text>
        </TouchableOpacity>
      </View>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

export default ProfileScreen;
