import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ReportCard: React.FC<any> = ({ report, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={() => onPress(report)}>
    <Text style={styles.title}>{report.title || 'Report'}</Text>
    <Text style={styles.date}>{new Date(report.createdAt).toLocaleString()}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: { padding: 12, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginBottom: 8 },
  title: { fontWeight: '600' },
  date: { color: '#666', marginTop: 6 },
});

export default ReportCard;