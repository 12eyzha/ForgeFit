import { View, FlatList } from "react-native";
import React, { useState } from "react";
import ItemHorizontal from "./ItemHorizontal";

export default function ListHorizontal({ data }) {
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
      keyExtractor={(item) => item.id.toString()}
      horizontal
      renderItem={({ item }) => (
        <ItemHorizontal
          item={item}
          isBookmarked={bookmark.includes(item.id)}
          onPress={() => toggleBookmark(item.id)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
      showsHorizontalScrollIndicator={false}
    />
  );
}