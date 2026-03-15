import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const ReportDetailScreen: React.FC<any> = ({ route }) => {
  const { report } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{report.title || 'Report'}</Text>
      {report.fileUrl ? <Image source={{ uri: report.fileUrl }} style={styles.image} /> : null}
      <Text>{report.notes}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  image: { width: '100%', height: 400, marginBottom: 12 },
});

export default ReportDetailScreen;