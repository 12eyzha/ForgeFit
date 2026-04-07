import { ScrollView, View } from "react-native";
import ListHorizontal from "./ListHorizontal";
import ItemSmall from "./ItemSmall";
import { WorkoutList } from "../data/workouts";

export default function ListBlog({ styles }) {
  const horizontal = WorkoutList.slice(0, 2);
  const vertical = WorkoutList.slice(2);

  return (
    <ScrollView>
      <View style={styles.listBlog}>
        <ListHorizontal data={horizontal} />

        <View style={styles.listCard}>
          {vertical.map((item) => (
            <ItemSmall key={item.id} item={item} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}