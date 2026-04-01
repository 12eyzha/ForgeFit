import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors } from '../../assets/theme';

const data = ['Strength', 'Cardio', 'HIIT', 'Yoga'];

export default function CategoryList() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {data.map((item, i) => (
        <View key={i} style={styles.item}>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: colors.grey(0.1),
    padding: 10,
    borderRadius: 20,
    marginLeft: 16,
  },
  text: {
    fontFamily: 'Pjs-Bold',
  },
});