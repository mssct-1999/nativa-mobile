import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

const products = [
  { id: 1, name: "Coca-Cola", sku: "SKU0001", price: 2.5 },
  { id: 2, name: "Lait", sku: "SKU0002", price: 1.7 },
  { id: 3, name: "Pain", sku: "SKU0003", price: 1.2 },
  { id: 4, name: "Chips", sku: "SKU0004", price: 2.1 },
];

export default function ProductsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput style={styles.search} placeholder="Search products" />

      <View style={styles.card}>
        {products.map((product) => (
          <View key={product.id} style={styles.row}>
            <View>
              <Text style={styles.name}>{product.name}</Text>
              <Text style={styles.meta}>{product.sku}</Text>
            </View>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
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
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
  },
  meta: {
    fontSize: 12,
    color: "#64748b",
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },
});
