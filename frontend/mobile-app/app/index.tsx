import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Medicine Compliance App</Text>

      {/* STATIC LOGIN – DOCTOR */}
      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.replace('/(tabs)')}
      >
        <Text style={styles.btnText}>Login as Doctor</Text>
      </TouchableOpacity>

      {/* STATIC LOGIN – PATIENT */}
      <TouchableOpacity
        style={styles.btnAlt}
        onPress={() => router.replace('/(tabs)/explore')}
      >
        <Text style={styles.btnText}>Login as Patient</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F6F9F8' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, color: '#1E7F6D' },
  btn: { backgroundColor: '#1E7F6D', padding: 15, borderRadius: 10, width: 220, marginBottom: 10 },
  btnAlt: { backgroundColor: '#95A5A6', padding: 15, borderRadius: 10, width: 220 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});
