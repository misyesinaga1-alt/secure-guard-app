import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function Home() {
  const { name } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>

      <Text style={styles.text}>
        Welcome, {name || "User"} 👋
      </Text>

      {/* 🔥 LOGOUT */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 26, marginBottom: 10 },
  text: { fontSize: 20, marginBottom: 20 },
  button: { backgroundColor: 'red', padding: 12, borderRadius: 5 },
  buttonText: { color: '#fff' }
});