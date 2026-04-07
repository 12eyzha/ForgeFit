import { useState } from "react";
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
import { colors, fontType } from "./assets/theme";

import Header from "./src/components/header";
import ListBlog from "./src/components/ListBlog";
import { CategoryList } from "./src/data/categories";

export default function App() {
  const [loaded] = useFonts(fontType);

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
      <ListBlog styles={styles} />
    </SafeAreaView>
  );
}

//////////////////////////////////////////////////////
// 🔥 COMPONENT CATEGORY (STATE ADA DI SINI)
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