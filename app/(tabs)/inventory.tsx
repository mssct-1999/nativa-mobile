import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

const inventory = [
  { id: 1, product: "Coca-Cola", warehouse: "Main", qty: 120 },
  { id: 2, product: "Lait", warehouse: "Main", qty: 80 },
  { id: 3, product: "Pain", warehouse: "Secondary", qty: 45 },
];

export default function InventoryScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput style={styles.search} placeholder="Search inventory" />

      <View style={styles.card}>
        {inventory.map((item) => (
          <View key={item.id} style={styles.row}>
            <View>
              <Text style={styles.name}>{item.product}</Text>
              <Text style={styles.meta}>{item.warehouse}</Text>
            </View>
            <Text style={styles.qty}>{item.qty}</Text>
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
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
  },
  meta: {
    fontSize: 12,
    color: "#64748b",
  },
  qty: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },
});
