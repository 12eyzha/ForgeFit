import { View, Text, TouchableOpacity } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function BlogDetail() {
  const navigation = useNavigation();
  const route = useRoute();

  const { blogId } = route.params || {};

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Detail Blog</Text>
      <Text>ID: {blogId}</Text>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={{ marginTop: 20, color: "blue" }}>Kembali</Text>
      </TouchableOpacity>
    </View>
  );
}