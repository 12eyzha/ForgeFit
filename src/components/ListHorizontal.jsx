import { View, FlatList } from "react-native";
import React, { useState } from "react";
import ItemHorizontal from "./ItemHorizontal";

export default function ListHorizontal({ data = [] }) {
  const [bookmark, setBookmark] = useState([]);

  const toggleBookmark = (id) => {
    if (bookmark.includes(id)) {
      setBookmark(bookmark.filter((item) => item !== id));
    } else {
      setBookmark([...bookmark, id]);
    }
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => index.toString()}
      horizontal
      renderItem={({ item, index }) => (
        <ItemHorizontal
          item={item}
          isBookmarked={bookmark.includes(index)}
          onPress={() => toggleBookmark(index)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
      showsHorizontalScrollIndicator={false}
    />
  );
}