import { router } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useState } from 'react';

<TouchableOpacity
  style={{ alignSelf: 'flex-end', marginBottom: 10 }}
  onPress={() => router.replace('/')}
>
  <Text style={{ color: 'red', fontWeight: '600' }}>Logout</Text>
</TouchableOpacity>

export default function DoctorDashboard() {
  // 🔁 STATIC MOCK DATA (Later → API)
  const [patients] = useState([
    { id: '1', name: 'Rahul Das', compliance: 92 },
    { id: '2', name: 'Anita Sen', compliance: 68 },
    { id: '3', name: 'Suman Roy', compliance: 80 },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Doctor Dashboard</Text>

      <FlatList
        data={patients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Compliance: {item.compliance}%</Text>

            <View style={styles.barBg}>
              <View style={[styles.bar, { width: `${item.compliance}%` }]} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F6F9F8' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: '600' },
  barBg: { height: 8, backgroundColor: '#ddd', borderRadius: 5, marginTop: 6 },
  bar: { height: 8, backgroundColor: '#2ECC71', borderRadius: 5 },
});

