import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

const cart = [
  { id: 1, name: "Coca-Cola", qty: 2, price: 2.5 },
  { id: 2, name: "Pain", qty: 1, price: 1.2 },
];

export default function PosScreen() {
  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.sectionTitle}>Scan or search</Text>
      <TextInput style={styles.input} placeholder="Scan barcode / SKU" />
      <TextInput style={styles.input} placeholder="Search by name" />

      <Text style={styles.sectionTitle}>Cart</Text>
      <View style={styles.card}>
        {cart.map((item) => (
          <View key={item.id} style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>x{item.qty}</Text>
            <Text style={styles.price}>${(item.qty * item.price).toFixed(2)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
  input: {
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
    gap: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
  },
  meta: {
    fontSize: 12,
    color: "#64748b",
  },
  price: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0f172a",
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 6,
  },
  totalLabel: {
    fontSize: 14,
    color: "#64748b",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },
});
