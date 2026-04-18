import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePhone = (phone) => {
    const regex = /^[0-9]{10,}$/;
    return regex.test(phone);
  };

  const handleRegister = () => {
    if (!name || !email || !phone || !password || !confirmPassword) {
      alert("Semua field wajib diisi!");
      return;
    }

    if (!validateEmail(email)) {
      alert("Email tidak valid!");
      return;
    }

    if (!validatePhone(phone)) {
      alert("Nomor harus angka & minimal 10 digit!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Password tidak cocok!");
      return;
    }

    router.push({
      pathname: '/home',
      params: { name }
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Text style={styles.title}>Register</Text>

      <TextInput placeholder="Nama" style={styles.input} onChangeText={setName} />
      <TextInput placeholder="Email" style={styles.input} onChangeText={setEmail} />
      <TextInput placeholder="Phone" style={styles.input} keyboardType="numeric" onChangeText={setPhone} />
      <TextInput placeholder="Password" style={styles.input} secureTextEntry onChangeText={setPassword} />
      <TextInput placeholder="Confirm Password" style={styles.input} secureTextEntry onChangeText={setConfirmPassword} />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>

      {/* 🔥 BALIK KE LOGIN */}
      <TouchableOpacity onPress={() => router.replace('/')}>
        <Text style={styles.link}>Sudah punya akun? Login</Text>
      </TouchableOpacity>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
  button: { backgroundColor: 'green', padding: 12, borderRadius: 5 },
  buttonText: { color: '#fff', textAlign: 'center' },
  link: { textAlign: 'center', marginTop: 15, color: 'blue' }
});