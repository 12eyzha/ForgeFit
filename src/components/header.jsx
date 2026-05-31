import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Dumbbell } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";

export default function Header() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ForgeFit</Text>

      <View style={styles.rightContainer}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("AddWorkout")}
        >
          <Text style={styles.addText}>+</Text>
        </TouchableOpacity>

        <Dumbbell size={24} color={colors.black()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 60,
  },

  title: {
    fontSize: 22,
    fontFamily: "Pjs-ExtraBold",
  },

  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  addButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.blue(),
    justifyContent: "center",
    alignItems: "center",
  },

  addText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: -2,
  },
});