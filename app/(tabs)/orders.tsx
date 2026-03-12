import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

const orders = [
  { id: 101, number: "O8A1D2F3", client: "ACME", status: "Completed", total: 120.5 },
  { id: 102, number: "O2B9C1A4", client: "Green Shop", status: "Pending", total: 86.2 },
  { id: 103, number: "O9D4E2F7", client: "Market Plus", status: "Completed", total: 54.0 },
];

export default function OrdersScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput style={styles.search} placeholder="Search orders" />

      <View style={styles.card}>
        {orders.map((order) => (
          <View key={order.id} style={styles.row}>
            <View>
              <Text style={styles.number}>{order.number}</Text>
              <Text style={styles.meta}>{order.client}</Text>
            </View>
            <View style={styles.right}>
              <Text
                style={[
                  styles.status,
                  order.status === "Completed" ? styles.statusSuccess : styles.statusWarning,
                ]}
              >
                {order.status}
              </Text>
              <Text style={styles.total}>${order.total.toFixed(2)}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  search: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#ffffff",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 12,
    gap: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  number: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
  },
  meta: {
    fontSize: 12,
    color: "#64748b",
  },
  right: {
    alignItems: "flex-end",
  },
  status: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
  },
  statusSuccess: {
    backgroundColor: "#dcfce7",
    color: "#15803d",
  },
  statusWarning: {
    backgroundColor: "#fef3c7",
    color: "#b45309",
  },
  total: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "700",
    color: "#0f172a",
  },
});
