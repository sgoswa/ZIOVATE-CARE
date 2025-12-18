import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function PatientCalendar() {
  // 🔁 STATIC HISTORY DATA
  const [history] = useState([
    { date: '17 Sep', name: 'Metformin 500mg', status: 'TAKEN' },
    { date: '17 Sep', name: 'Vitamin D3', status: 'SKIPPED' },
    { date: '16 Sep', name: 'Metformin 500mg', status: 'TAKEN' },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Medicine History</Text>

      <FlatList
        data={history}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.date}</Text>
            <Text>{item.name}</Text>
            <Text>Status: {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F6F9F8' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10 },
});
