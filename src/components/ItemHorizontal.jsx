import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Bookmark } from "lucide-react-native";
import { colors } from "../../assets/theme";
import { useNavigation } from "@react-navigation/native";

export default function ItemHorizontal({ item, isBookmarked, onPress }) {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("BlogDetail", { blogId: item.id })
      }
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.overlay}>
        <Text style={styles.title}>{item.title}</Text>

        {/* Bookmark tetap bisa diklik */}
        <TouchableOpacity onPress={onPress}>
          <Bookmark
            color={colors.white()}
            fill={isBookmarked ? colors.white() : "transparent"}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 250,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },
  overlay: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    color: "white",
    fontWeight: "bold",
  },
});