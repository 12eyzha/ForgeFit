import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
} from "react-native";
import { colors } from "../../assets/theme";
import ItemSmall from "../components/ItemSmall";
import { getWorkouts } from "../api/workoutApi";

export default function Discover() {
  const [search, setSearch] = useState("");
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getWorkouts();
      setWorkouts(data);
    };

    fetchData();
  }, []);

  const filteredData = workouts.filter((item) =>
    item.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Discover 🔍</Text>

      <TextInput
        placeholder="Cari workout..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <FlatList
        data={filteredData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <ItemSmall item={item} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  search: {
    backgroundColor: colors.grey(0.1),
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
});