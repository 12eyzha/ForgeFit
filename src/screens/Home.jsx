import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { colors, fontType } from "../../assets/theme";

import Header from "../components/Header";
import ListBlog from "../components/ListBlog";
import { CategoryList } from "../data/categories";
import { getWorkouts } from "../api/workoutApi";

export default function Home() {
  const [loaded] = useFonts(fontType);
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getWorkouts();
      setWorkouts(data);
      console.log("Workout dari API:", data);
    };

    fetchData();
  }, []);

  if (!loaded) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.white()} barStyle="dark-content" />

      <Header />

      {/* CATEGORY */}
      <View style={styles.listCategory}>
        <FlatListCategory />
      </View>

      {/* LIST WORKOUT */}
      <ListBlog
    styles={styles}
   data={workouts}
    />
      {/* DEBUG */}
      <Text
        style={{
          textAlign: "center",
          marginVertical: 10,
        }}
      >
      </Text>
    </SafeAreaView>
  );
}

//////////////////////////////////////////////////////
// CATEGORY (STATE)
//////////////////////////////////////////////////////

const ItemCategory = ({ item, onPress, color }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={category.item}>
        <Text style={{ ...category.title, color }}>
          {item.categoryName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const FlatListCategory = () => {
  const [selected, setSelected] = useState(1);

  return (
    <FlatList
      data={CategoryList}
      keyExtractor={(item) => item.id.toString()}
      horizontal
      renderItem={({ item }) => {
        const color =
          item.id === selected ? colors.blue() : colors.grey();

        return (
          <ItemCategory
            item={item}
            color={color}
            onPress={() => setSelected(item.id)}
          />
        );
      }}
      ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
      contentContainerStyle={{ paddingHorizontal: 24 }}
      showsHorizontalScrollIndicator={false}
    />
  );
};

//////////////////////////////////////////////////////
// STYLE
//////////////////////////////////////////////////////

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white(),
  },
  listCategory: {
    paddingVertical: 10,
  },
  listBlog: {
    paddingVertical: 10,
    gap: 10,
  },
  listCard: {
    paddingVertical: 10,
    gap: 15,
  },
});

const category = StyleSheet.create({
  item: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: colors.grey(0.08),
  },
  title: {
    fontFamily: "Pjs-SemiBold",
    fontSize: 14,
  },
});