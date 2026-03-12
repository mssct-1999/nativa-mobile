import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function SettingsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.meta}>Manage your account settings</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Language</Text>
        <Text style={styles.meta}>EN / FR / PT</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>API</Text>
        <Text style={styles.meta}>Set API base URL and token</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 12,
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
  },
  meta: {
    fontSize: 12,
    color: "#64748b",
  },
});
