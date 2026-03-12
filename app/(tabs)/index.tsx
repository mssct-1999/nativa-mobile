import { ScrollView, StyleSheet, Text, View } from "react-native";

const metrics = [
  { label: "Total products", value: "248" },
  { label: "Open orders", value: "18" },
  { label: "Inventory alerts", value: "6" },
  { label: "Revenue (30d)", value: "$24,180" },
];

const topSold = [
  { name: "Coca-Cola", qty: 132 },
  { name: "Lait", qty: 108 },
  { name: "Pain", qty: 87 },
  { name: "Chips", qty: 64 },
];

export default function DashboardScreen() {
  const maxQty = Math.max(...topSold.map((row) => row.qty), 1);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.sectionTitle}>Overview</Text>
      <View style={styles.metricGrid}>
        {metrics.map((metric) => (
          <View key={metric.label} style={styles.metricCard}>
            <Text style={styles.metricLabel}>{metric.label}</Text>
            <Text style={styles.metricValue}>{metric.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Top sold products</Text>
      <View style={styles.card}>
        {topSold.map((row) => (
          <View key={row.name} style={styles.barRow}>
            <Text style={styles.barLabel} numberOfLines={1}>
              {row.name}
            </Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${(row.qty / maxQty) * 100}%` }]} />
            </View>
            <Text style={styles.barValue}>{row.qty}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  metricCard: {
    width: "48%",
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  metricLabel: {
    fontSize: 12,
    color: "#64748b",
  },
  metricValue: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 12,
    gap: 10,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  barLabel: {
    width: 90,
    fontSize: 13,
    color: "#0f172a",
  },
  barTrack: {
    flex: 1,
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 999,
    overflow: "hidden",
  },
  barFill: {
    height: 8,
    backgroundColor: "#10b981",
  },
  barValue: {
    width: 36,
    textAlign: "right",
    fontSize: 12,
    color: "#0f172a",
    fontWeight: "600",
  },
});
