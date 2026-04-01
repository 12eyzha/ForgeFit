import { View, Text, StyleSheet } from 'react-native';
import { Dumbbell } from 'lucide-react-native';
import { colors } from '../../assets/theme';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ForgeFit</Text>
      <Dumbbell size={24} color={colors.black()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 60,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Pjs-ExtraBold',
  },
});