import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { colors } from "../../assets/theme";
import { useNavigation } from "@react-navigation/native";

export default function ItemSmall({ item }) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("BlogDetail", { blogId: item.id })
      }
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.text}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text>{item.createdAt}</Text>
      </View>
    </TouchableOpacity>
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
  title: {
    fontWeight: "bold",
  },
});