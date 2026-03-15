import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useAppSelector } from '../../store/hooks';

const PatientHistoryScreen: React.FC = () => {
  const history = useAppSelector(s => s.profile.patientHistory);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patient History</Text>
      
      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No history entries yet.</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.historyCard}>
              <View style={styles.header}>
                <Text style={styles.date}>{item.date}</Text>
                <Text style={styles.itemTitle}>{item.title}</Text>
              </View>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  listContent: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', padding: 20, paddingBottom: 0, color: '#2c3e50' },
  historyCard: { backgroundColor: '#fff', borderRadius: 12, padding: 15, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  header: { marginBottom: 10 },
  date: { fontSize: 12, color: '#27ae60', fontWeight: '700', marginBottom: 2 },
  itemTitle: { fontSize: 18, fontWeight: '600', color: '#2c3e50' },
  description: { fontSize: 14, color: '#666', lineHeight: 20 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyText: { fontSize: 16, color: '#999', textAlign: 'center' },
});

export default PatientHistoryScreen;
