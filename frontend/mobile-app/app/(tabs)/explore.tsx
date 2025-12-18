import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function PatientHome() {
  const [todayMedicines] = useState([
    { id: '1', time: '8 am', name: 'Metformin 500 mg', qty: 2 },
    { id: '2', time: '8 am', name: 'Metformin 500 mg', qty: 1 },
    { id: '3', time: '10 am', name: 'Metformin 500 mg', qty: 2 },
    { id: '4', time: '10 am', name: 'Metformin 500 mg', qty: 1 },
  ]);

  const [upcoming] = useState([
    { id: '5', time: '6 pm', name: 'Metformin 500 mg', qty: 2 },
    { id: '6', time: '8 pm', name: 'Metformin 500 mg', qty: 2 },
  ]);

  const renderPills = (qty: number) => {
    return (
      <View style={{ flexDirection: 'row' }}>
        {Array.from({ length: qty }).map((_, i) => (
          <View key={i} style={styles.pill} />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* DATE HEADER */}
      <View style={styles.dateHeader}>
        <Ionicons name="chevron-back" size={20} />
        <Text style={styles.dateText}>Today, 17th Sep</Text>
        <Ionicons name="chevron-forward" size={20} />
      </View>

      {/* TODAY LIST */}
      <FlatList
        data={todayMedicines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardRow}>
            <View style={styles.timeBlock}>
              <Ionicons name="sunny-outline" size={18} />
              <Text style={styles.timeText}>{item.time}</Text>
            </View>

            <View style={styles.card}>
              <Ionicons name="checkmark-circle" size={26} color="#1E7F6D" />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.medText}>{item.name}</Text>
                <Text style={styles.subText}>in empty stomach</Text>
              </View>
              {renderPills(item.qty)}
              <Ionicons name="close-circle" size={26} color="#C0392B" />
            </View>
          </View>
        )}
      />

      {/* ACTION BUTTONS */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.takenAll}>
          <Text style={styles.actionText}>Taken All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipAll}>
          <Text style={styles.actionText}>Skip All</Text>
        </TouchableOpacity>
      </View>

      {/* UPCOMING */}
      <Text style={styles.upcomingTitle}>Upcoming</Text>

      {upcoming.map((u) => (
        <View key={u.id} style={styles.upcomingRow}>
          <Ionicons name="moon-outline" size={18} />
          <Text style={styles.timeText}>{u.time}</Text>
          <View style={styles.upcomingCard}>
            <Text style={styles.medText}>{u.name}</Text>
            {renderPills(u.qty)}
          </View>
        </View>
      ))}

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <Ionicons name="notifications-outline" size={24} />
        <View style={styles.plusBtn}>
          <Ionicons name="add" size={30} color="#fff" />
        </View>
        <Ionicons name="menu" size={24} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F9F8', padding: 12 },

  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginVertical: 10,
  },
  dateText: { fontSize: 16, fontWeight: '600', color: '#1E7F6D' },

  cardRow: { flexDirection: 'row', marginBottom: 10 },
  timeBlock: { width: 50, alignItems: 'center' },
  timeText: { fontSize: 12 },

  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#9ED0C3',
    borderRadius: 10,
    padding: 10,
    gap: 8,
  },

  medText: { fontSize: 14, fontWeight: '600' },
  subText: { fontSize: 11 },

  pill: {
    width: 8,
    height: 16,
    borderRadius: 4,
    backgroundColor: '#3498DB',
    marginHorizontal: 2,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  takenAll: {
    flex: 1,
    backgroundColor: '#27AE60',
    padding: 10,
    borderRadius: 6,
    marginRight: 6,
  },
  skipAll: {
    flex: 1,
    backgroundColor: '#C0392B',
    padding: 10,
    borderRadius: 6,
    marginLeft: 6,
  },
  actionText: { color: '#fff', textAlign: 'center', fontWeight: '600' },

  upcomingTitle: { fontSize: 14, fontWeight: '600', marginVertical: 6 },

  upcomingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  upcomingCard: {
    flex: 1,
    backgroundColor: '#CFEDE4',
    borderRadius: 8,
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  bottomNav: {
    height: 60,
    backgroundColor: '#0B5345',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 10,
    borderRadius: 12,
  },
  plusBtn: {
    width: 50,
    height: 50,
    backgroundColor: '#1E7F6D',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -20,
  },
});
