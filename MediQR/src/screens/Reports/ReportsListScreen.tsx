import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import ReportCard from '../../components/ReportCard';

const ReportsListScreen: React.FC<any> = ({ navigation }) => {
  const reports = useAppSelector(s => s.reports.reports);

  return (
    <View style={styles.container}>
      <FlatList
        data={reports}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <ReportCard report={item} onPress={() => navigation.navigate('ReportDetail', { report: item })} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 } });

export default ReportsListScreen;