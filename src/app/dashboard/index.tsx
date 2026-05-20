import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        CRM Dashboard
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Total Customers
        </Text>

        <Text style={styles.cardValue}>
          245
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Total Revenue
        </Text>

        <Text style={styles.cardValue}>
          ₹1,25,000
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f3f4f6',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    marginTop: 50,
    marginBottom: 30,
    color: '#111827',
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 10,
  },

  cardValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2563eb',
  },
});