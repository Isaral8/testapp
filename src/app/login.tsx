import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { router } from 'expo-router';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        CRM Login
      </Text>

      <TextInput
        placeholder="Enter Email"
        style={styles.input}
        placeholderTextColor="#9ca3af"
      />

      <TextInput
        placeholder="Enter Password"
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#9ca3af"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/dashboard' as any)}
      >
        <Text style={styles.buttonText}>
          Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#ffffff',
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 30,
    textAlign: 'center',
    color: '#111827',
  },

  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
    fontSize: 16,
    color: '#111827',
  },

  button: {
    backgroundColor: '#2563eb',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});