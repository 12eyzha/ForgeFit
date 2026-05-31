import { ScrollView, View, Text } from "react-native";
import ListHorizontal from "./ListHorizontal";
import ItemSmall from "./ItemSmall";

export default function ListBlog({ styles, data = [] }) {
  const horizontal = data.slice(0, 2);
  const vertical = data.slice(2);

  if (data.length === 0) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Loading workout...</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      <View style={styles.listBlog}>
        <ListHorizontal data={horizontal} />

        <View style={styles.listCard}>
          {vertical.map((item, index) => (
            <ItemSmall
              key={index.toString()}
              item={item}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}