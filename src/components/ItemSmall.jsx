import { View, Text, StyleSheet, Image } from "react-native";
import { colors } from "../../assets/theme";

export default function ItemSmall({ item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.text}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text>{item.createdAt}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    margin: 16,
  },
  image: {
    width: 80,
    height: 80,
  },
  text: {
    marginLeft: 10,
  },
  category: {
    color: colors.blue(),
  },
});