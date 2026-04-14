import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
} from "react-native";
import { colors } from "../../assets/theme";
import { WorkoutList } from "../data/workouts";
import ItemSmall from "../components/ItemSmall";

export default function Discover() {
  const [search, setSearch] = useState("");

  // 🔍 filter workout berdasarkan search
  const filteredData = WorkoutList.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* 🔥 HEADER */}
      <Text style={styles.title}>Discover 🔍</Text>

      {/* 🔍 SEARCH BAR */}
      <TextInput
        placeholder="Cari workout..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* 📋 LIST WORKOUT */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ItemSmall item={item} />}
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