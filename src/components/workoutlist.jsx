import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../assets/theme';

const workouts = [
  {
    title: 'Full Body Workout',
    category: 'Strength',
    image: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e',
  },
  {
    title: 'Fat Burn HIIT',
    category: 'Cardio',
    image: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74',
  },
];

export default function WorkoutList() {
  return (
    <ScrollView style={{ marginTop: 10 }}>
      {workouts.map((item, i) => (
        <View key={i} style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.text}>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.title}>{item.title}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: colors.grey(0.05),
    borderRadius: 10,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  text: {
    padding: 10,
  },
  category: {
    color: colors.blue(),
  },
  title: {
    fontFamily: 'Pjs-Bold',
  },
});